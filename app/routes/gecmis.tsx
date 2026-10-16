import { Droplet } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { ConfirmSheet } from "../components/confirm-sheet";
import { DayCard } from "../components/day-card";
import { formatTime } from "../components/entry-row";
import { PageHeader } from "../components/page-header";
import { deleteDay, deleteEntry } from "../data/actions";
import type { Entry } from "../data/db";
import { useHistory, useTodayKey } from "../data/hooks";

export function meta() {
	return [{ title: "Geçmiş · Su" }];
}

export default function Gecmis() {
	const history = useHistory();
	const today = useTodayKey();
	const [openDays, setOpenDays] = useState<Set<string>>(() => new Set());
	const [menuDay, setMenuDay] = useState<string | null>(null);
	const [pending, setPending] = useState<Entry | null>(null);
	const [confirmOpen, setConfirmOpen] = useState(false);
	// Panel kapanırken de metin görünsün diye ayrı tutulur.
	const [shown, setShown] = useState<Entry | null>(null);

	const toggle = (day: string) =>
		setOpenDays((prev) => {
			const next = new Set(prev);
			if (!next.delete(day)) next.add(day);
			return next;
		});

	const closeMenu = useCallback(() => setMenuDay(null), []);

	const requestDelete = useCallback((entry: Entry) => {
		setPending(entry);
		setShown(entry);
		setConfirmOpen(true);
	}, []);

	const cancelDelete = useCallback(() => {
		setConfirmOpen(false);
		setPending(null);
	}, []);

	const confirmDelete = async () => {
		setConfirmOpen(false);
		if (pending) await deleteEntry(pending.id);
		setPending(null);
	};

	return (
		<>
			<PageHeader title="Geçmiş" />
			{history &&
				(history.length === 0 ? (
					<motion.div
						className="flex flex-1 flex-col items-center justify-center gap-4 text-muted"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ type: "spring", bounce: 0.3 }}
					>
						<span className="flex size-20 items-center justify-center rounded-full bg-surface shadow-surface">
							<Droplet className="size-8 text-accent" strokeWidth={2} />
						</span>
						<p className="text-base font-medium">Henüz kayıt yok</p>
					</motion.div>
				) : (
					<ul className="mt-6">
						<AnimatePresence>
							{history.map((summary, index) => (
								<DayCard
									key={summary.day}
									index={index}
									summary={summary}
									today={today}
									open={openDays.has(summary.day)}
									onToggle={() => toggle(summary.day)}
									menuOpen={menuDay === summary.day}
									onOpenMenu={() => setMenuDay(summary.day)}
									onCloseMenu={closeMenu}
									onDeleteDay={() => {
										setMenuDay(null);
										deleteDay(summary.day);
									}}
									pendingEntryId={pending?.id ?? null}
									onRequestDeleteEntry={requestDelete}
								/>
							))}
						</AnimatePresence>
					</ul>
				))}
			<ConfirmSheet
				open={confirmOpen}
				title="Kaydı sil?"
				confirmLabel="Sil"
				onConfirm={confirmDelete}
				onCancel={cancelDelete}
			>
				{shown && (
					<p className="mt-2 text-center text-sm text-muted tabular-nums">
						{formatTime(shown.createdAt)} ·{" "}
						{shown.amount.toLocaleString("tr-TR")} ml
					</p>
				)}
			</ConfirmSheet>
		</>
	);
}
