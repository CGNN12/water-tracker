import { PartyPopper } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CustomAmountSheet } from "../components/custom-amount-sheet";
import { PageHeader } from "../components/page-header";
import { QuickAdd } from "../components/quick-add";
import { UndoPill, type UndoTarget } from "../components/undo-pill";
import { WaterGauge } from "../components/water-gauge";
import { addEntry, deleteEntry } from "../data/actions";
import { useSettings, useToday } from "../data/hooks";

const UNDO_MS = 5000;

export function meta() {
	return [{ title: "Su Ekle · Su" }];
}

export default function Home() {
	const today = useToday();
	const settings = useSettings();
	const [sheetOpen, setSheetOpen] = useState(false);
	const [undo, setUndo] = useState<UndoTarget | null>(null);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => () => clearTimeout(timer.current), []);

	const add = async (amount: number) => {
		navigator.vibrate?.(10);
		const id = await addEntry(amount);
		clearTimeout(timer.current);
		setUndo({ id, amount });
		timer.current = setTimeout(() => setUndo(null), UNDO_MS);
	};

	const undoLast = async () => {
		if (!undo) return;
		clearTimeout(timer.current);
		setUndo(null);
		await deleteEntry(undo.id);
	};

	const closeSheet = useCallback(() => setSheetOpen(false), []);

	return (
		<>
			<PageHeader title="Su Ekle" />
			{today && settings && (
				<div className="flex flex-1 flex-col justify-center gap-10 py-8">
					<div>
						<WaterGauge total={today.total} goal={today.goal} />
						<div className="mt-5 flex h-6 justify-center">
							<AnimatePresence>
								{today.reached && (
									<motion.p
										className="flex items-center gap-2 text-sm font-semibold text-[#20a585]"
										initial={{ opacity: 0, y: 8, scale: 0.9 }}
										animate={{ opacity: 1, y: 0, scale: 1 }}
										exit={{ opacity: 0, y: 8, scale: 0.9 }}
										transition={{ type: "spring", bounce: 0.4 }}
									>
										<PartyPopper className="size-4" strokeWidth={2.4} />
										Hedefe ulaştın
									</motion.p>
								)}
							</AnimatePresence>
						</div>
					</div>
					<QuickAdd
						amounts={settings.quickAmounts}
						onAdd={add}
						onCustom={() => setSheetOpen(true)}
					/>
				</div>
			)}
			<CustomAmountSheet
				open={sheetOpen}
				onClose={closeSheet}
				onAdd={(ml) => {
					setSheetOpen(false);
					add(ml);
				}}
			/>
			<UndoPill target={undo} duration={UNDO_MS} onUndo={undoLast} />
		</>
	);
}
