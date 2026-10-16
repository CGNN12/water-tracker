import { dayKey, todayKey } from "./day";
import { db, MAX_QUICK_AMOUNTS, MIN_QUICK_AMOUNTS, SETTINGS_ID } from "./db";

function assertAmount(ml: number) {
	if (!Number.isInteger(ml) || ml <= 0) {
		throw new Error(`Geçersiz miktar: ${ml}`);
	}
}

export async function addEntry(amount: number, at: Date = new Date()) {
	assertAmount(amount);
	return db.entries.add({
		amount,
		createdAt: at.getTime(),
		day: dayKey(at),
	});
}

export async function deleteEntry(id: number) {
	await db.entries.delete(id);
}

export async function deleteDay(day: string) {
	await db.entries.where("day").equals(day).delete();
}

// Bugünden itibaren geçerli olur; önceki günlerin hedefi değişmez.
export async function setDailyGoal(goal: number) {
	assertAmount(goal);
	await db.goals.put({ day: todayKey(), goal });
}

export async function setQuickAmounts(amounts: number[]) {
	if (
		amounts.length < MIN_QUICK_AMOUNTS ||
		amounts.length > MAX_QUICK_AMOUNTS
	) {
		throw new Error(
			`Kapsül sayısı ${MIN_QUICK_AMOUNTS}–${MAX_QUICK_AMOUNTS} arasında olmalı`,
		);
	}
	amounts.forEach(assertAmount);
	await db.settings.put({ id: SETTINGS_ID, quickAmounts: amounts });
}
