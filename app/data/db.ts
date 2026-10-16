import Dexie, { type EntityTable } from "dexie";

export interface Entry {
	id: number;
	amount: number;
	createdAt: number;
	day: string;
}

export interface Settings {
	id: "main";
	quickAmounts: number[];
}

// Hedef geçmişi: bir günün hedefi, o güne kadar yapılan son değişikliktir.
export interface GoalChange {
	day: string;
	goal: number;
}

export const DEFAULT_GOAL = 2000;
export const DEFAULT_QUICK_AMOUNTS = [200, 330, 500];
export const MIN_QUICK_AMOUNTS = 1;
export const MAX_QUICK_AMOUNTS = 5;
export const SETTINGS_ID = "main";
const INITIAL_GOAL_DAY = "0000-01-01";

export const db = new Dexie("su") as Dexie & {
	entries: EntityTable<Entry, "id">;
	settings: EntityTable<Settings, "id">;
	goals: EntityTable<GoalChange, "day">;
};

db.version(1).stores({
	entries: "++id, day, createdAt",
	settings: "id",
	goals: "day",
});

db.on("populate", async (tx) => {
	await tx.table("settings").add({
		id: SETTINGS_ID,
		quickAmounts: DEFAULT_QUICK_AMOUNTS,
	});
	await tx.table("goals").add({ day: INITIAL_GOAL_DAY, goal: DEFAULT_GOAL });
});

export async function goalFor(day: string): Promise<number> {
	const change = await db.goals.where("day").belowOrEqual(day).last();
	return change?.goal ?? DEFAULT_GOAL;
}
