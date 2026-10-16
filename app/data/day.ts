// Gün 03:00'te başlar; 00:00–02:59 arası önceki güne sayılır.
export const DAY_START_HOUR = 3;

export function dayKey(date: Date = new Date()): string {
	const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
	if (date.getHours() < DAY_START_HOUR) d.setDate(d.getDate() - 1);
	const month = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${d.getFullYear()}-${month}-${day}`;
}

export function todayKey(): string {
	return dayKey(new Date());
}

export function msUntilNextDay(now: Date = new Date()): number {
	const next = new Date(
		now.getFullYear(),
		now.getMonth(),
		now.getDate(),
		DAY_START_HOUR,
	);
	if (next <= now) next.setDate(next.getDate() + 1);
	return next.getTime() - now.getTime();
}
