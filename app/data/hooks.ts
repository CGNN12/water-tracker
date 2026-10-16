import { useLiveQuery } from "dexie-react-hooks";
import { useEffect, useState } from "react";
import { msUntilNextDay, todayKey } from "./day";
import {
	DEFAULT_GOAL,
	DEFAULT_QUICK_AMOUNTS,
	db,
	type Entry,
	type GoalChange,
	goalFor,
	SETTINGS_ID,
} from "./db";

export interface DaySummary {
	day: string;
	entries: Entry[];
	total: number;
	goal: number;
	reached: boolean;
}

function summarize(day: string, entries: Entry[], goal: number): DaySummary {
	const total = entries.reduce((sum, e) => sum + e.amount, 0);
	return { day, entries, total, goal, reached: total >= goal };
}

// 03:00'te ve uygulama öne geldiğinde günü yeniler.
export function useTodayKey(): string {
	const [today, setToday] = useState(todayKey);

	useEffect(() => {
		const refresh = () => setToday(todayKey());
		let timer = setTimeout(function tick() {
			refresh();
			timer = setTimeout(tick, msUntilNextDay());
		}, msUntilNextDay());
		document.addEventListener("visibilitychange", refresh);
		return () => {
			clearTimeout(timer);
			document.removeEventListener("visibilitychange", refresh);
		};
	}, []);

	return today;
}

export function useSettings() {
	const today = useTodayKey();
	return useLiveQuery(async () => {
		const [settings, dailyGoal] = await Promise.all([
			db.settings.get(SETTINGS_ID),
			goalFor(today),
		]);
		return {
			dailyGoal,
			quickAmounts: settings?.quickAmounts ?? DEFAULT_QUICK_AMOUNTS,
		};
	}, [today]);
}

// Kayıtlar eskiden yeniye sıralı.
export function useToday(): DaySummary | undefined {
	const today = useTodayKey();
	return useLiveQuery(async () => {
		const [entries, goal] = await Promise.all([
			db.entries.where("day").equals(today).sortBy("createdAt"),
			goalFor(today),
		]);
		return summarize(today, entries, goal);
	}, [today]);
}

// En yeni gün üstte; her günün kayıtları eskiden yeniye.
export function useHistory(): DaySummary[] | undefined {
	return useLiveQuery(async () => {
		const [entries, goals] = await Promise.all([
			db.entries.orderBy("createdAt").toArray(),
			db.goals.orderBy("day").toArray(),
		]);

		const byDay = new Map<string, Entry[]>();
		for (const entry of entries) {
			const list = byDay.get(entry.day);
			if (list) list.push(entry);
			else byDay.set(entry.day, [entry]);
		}

		return [...byDay.keys()]
			.sort()
			.reverse()
			.map((day) => summarize(day, byDay.get(day) ?? [], goalOn(day, goals)));
	});
}

function goalOn(day: string, goals: GoalChange[]): number {
	let goal = DEFAULT_GOAL;
	for (const change of goals) {
		if (change.day > day) break;
		goal = change.goal;
	}
	return goal;
}
