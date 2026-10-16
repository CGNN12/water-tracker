import { Check, ChevronDown, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Entry } from "../data/db";
import type { DaySummary } from "../data/hooks";
import { AnimatedNumber } from "./animated-number";
import { EntryRow } from "./entry-row";

const LONG_PRESS_MS = 500;
const MOVE_TOLERANCE = 10;
const spring = { type: "spring", bounce: 0.25, duration: 0.45 } as const;

function parseDay(key: string) {
	const [y, m, d] = key.split("-").map(Number);
	return new Date(y, m - 1, d);
}

function dayLabel(day: string, today: string) {
	if (day === today) return "Bugün";
	const yesterday = parseDay(today);
	yesterday.setDate(yesterday.getDate() - 1);
	const date = parseDay(day);
	if (date.getTime() === yesterday.getTime()) return "Dün";
	return date.toLocaleDateString("tr-TR", {
		day: "numeric",
		month: "long",
		weekday: "long",
		year:
			date.getFullYear() === yesterday.getFullYear() ? undefined : "numeric",
	});
}

export function DayCard({
	index,
	summary,
	today,
	open,
	onToggle,
	menuOpen,
	onOpenMenu,
	onCloseMenu,
	onDeleteDay,
	pendingEntryId,
	onRequestDeleteEntry,
}: {
	index: number;
	summary: DaySummary;
	today: string;
	open: boolean;
	onToggle: () => void;
	menuOpen: boolean;
	onOpenMenu: () => void;
	onCloseMenu: () => void;
	onDeleteDay: () => void;
	pendingEntryId: number | null;
	onRequestDeleteEntry: (entry: Entry) => void;
}) {
	const { day, entries, total, goal, reached } = summary;
	const progress = Math.min(total / goal, 1);

	// Basılı tutma: süre dolarsa menü açılır ve ardından gelen tıklama yutulur.
	const press = useRef<{
		timer: ReturnType<typeof setTimeout>;
		x: number;
		y: number;
	} | null>(null);
	const longPressed = useRef(false);

	const cancelPress = () => {
		if (press.current) clearTimeout(press.current.timer);
		press.current = null;
	};

	useEffect(
		() => () => {
			if (press.current) clearTimeout(press.current.timer);
		},
		[],
	);

	const onPointerDown = (e: React.PointerEvent) => {
		longPressed.current = false;
		cancelPress();
		press.current = {
			x: e.clientX,
			y: e.clientY,
			timer: setTimeout(() => {
				longPressed.current = true;
				press.current = null;
				navigator.vibrate?.(15);
				onOpenMenu();
			}, LONG_PRESS_MS),
		};
	};

	const onPointerMove = (e: React.PointerEvent) => {
		const p = press.current;
		if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > MOVE_TOLERANCE) {
			cancelPress();
		}
	};

	const onClick = () => {
		if (longPressed.current) {
			longPressed.current = false;
			return;
		}
		onToggle();
	};

	return (
		<motion.li
			layout="position"
			initial={{ opacity: 0, y: 16 }}
			animate={{
				opacity: 1,
				y: 0,
				// Silinirken yeniden kayıt gelirse çıkış değerleri geri alınır.
				height: "auto",
				scale: 1,
				transition: { ...spring, delay: Math.min(index, 8) * 0.05 },
				transitionEnd: { overflow: "visible" },
			}}
			exit={{ opacity: 0, height: 0, scale: 0.95, overflow: "hidden" }}
			transition={spring}
		>
			<div className="pb-4">
				<motion.div
					className="rounded-[1.75rem] bg-surface shadow-surface"
					animate={{ scale: menuOpen ? 0.98 : 1 }}
					transition={spring}
				>
					<button
						type="button"
						aria-expanded={open}
						className="block w-full touch-manipulation select-none p-5 text-left [-webkit-touch-callout:none]"
						onPointerDown={onPointerDown}
						onPointerMove={onPointerMove}
						onPointerUp={cancelPress}
						onPointerCancel={cancelPress}
						onPointerLeave={cancelPress}
						onContextMenu={(e) => e.preventDefault()}
						onClick={onClick}
					>
						<div className="flex items-center justify-between gap-3">
							<span className="text-base font-semibold text-foreground first-letter:uppercase">
								{dayLabel(day, today)}
							</span>
							<div className="flex items-center gap-2">
								{reached && (
									<span className="flex items-center gap-1 rounded-full bg-[#20a585]/12 px-2.5 py-1 text-xs font-semibold text-[#20a585]">
										<Check className="size-3.5" strokeWidth={3} />
										Ulaşıldı
									</span>
								)}
								<motion.span
									className="text-muted"
									animate={{ rotate: open ? 180 : 0 }}
									transition={spring}
								>
									<ChevronDown className="size-5" strokeWidth={2.2} />
								</motion.span>
							</div>
						</div>
						<p className="mt-2 text-sm text-muted">
							<AnimatedNumber
								value={total}
								className="text-xl font-semibold tabular-nums text-foreground"
							/>{" "}
							/ {goal.toLocaleString("tr-TR")} ml
						</p>
						<div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-secondary">
							<motion.div
								className={`h-full rounded-full ${reached ? "bg-[#20a585]" : "bg-accent"}`}
								initial={{ width: 0 }}
								animate={{ width: `${progress * 100}%` }}
								transition={{ type: "spring", bounce: 0, duration: 0.8 }}
							/>
						</div>
					</button>
					<AnimatePresence initial={false}>
						{open && (
							<motion.div
								key="entries"
								className="overflow-hidden"
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: "auto", opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={spring}
							>
								<ul className="px-4 pb-3">
									<AnimatePresence initial={false}>
										{entries.map((entry) => (
											<EntryRow
												key={entry.id}
												entry={entry}
												pending={entry.id === pendingEntryId}
												onRequestDelete={onRequestDeleteEntry}
											/>
										))}
									</AnimatePresence>
								</ul>
							</motion.div>
						)}
					</AnimatePresence>
				</motion.div>
				<AnimatePresence>
					{menuOpen && (
						<DeleteDayButton onDelete={onDeleteDay} onClose={onCloseMenu} />
					)}
				</AnimatePresence>
			</div>
		</motion.li>
	);
}

// İlk basışta onay ister (kırmızı), ikinci basışta siler. Dışarı dokununca kapanır.
function DeleteDayButton({
	onDelete,
	onClose,
}: {
	onDelete: () => void;
	onClose: () => void;
}) {
	const ref = useRef<HTMLButtonElement>(null);
	const [armed, setArmed] = useState(false);

	useEffect(() => {
		const onDown = (e: PointerEvent) => {
			if (!ref.current?.contains(e.target as Node)) onClose();
		};
		document.addEventListener("pointerdown", onDown, true);
		return () => document.removeEventListener("pointerdown", onDown, true);
	}, [onClose]);

	const label = armed ? "Silmek için tekrar bas" : "Sil";

	return (
		<motion.div
			className="flex justify-center"
			initial={{ height: 0, opacity: 0, overflow: "hidden" }}
			animate={{
				height: "auto",
				opacity: 1,
				transitionEnd: { overflow: "visible" },
			}}
			exit={{ height: 0, opacity: 0, overflow: "hidden" }}
			transition={spring}
		>
			<motion.button
				ref={ref}
				type="button"
				layout
				className="mt-3 mb-1 flex h-11 items-center gap-2 overflow-hidden rounded-full px-5 text-sm font-semibold shadow-surface"
				initial={{ scale: 0.8, y: -8 }}
				animate={{
					scale: 1,
					y: 0,
					backgroundColor: armed ? "var(--danger)" : "var(--surface)",
					color: armed ? "var(--danger-foreground)" : "var(--danger)",
				}}
				exit={{ scale: 0.8, y: -8 }}
				transition={spring}
				whileTap={{ scale: 0.94 }}
				onClick={() => {
					if (armed) onDelete();
					else {
						navigator.vibrate?.(10);
						setArmed(true);
					}
				}}
			>
				<motion.span layout="position">
					<Trash2 className="size-4" strokeWidth={2.4} />
				</motion.span>
				<AnimatePresence mode="popLayout" initial={false}>
					<motion.span
						key={label}
						layout="position"
						className="whitespace-nowrap"
						initial={{ y: 18, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: -18, opacity: 0 }}
						transition={spring}
					>
						{label}
					</motion.span>
				</AnimatePresence>
			</motion.button>
		</motion.div>
	);
}
