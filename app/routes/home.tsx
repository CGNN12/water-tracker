import { useCallback, useEffect, useRef, useState } from "react";
import { CustomAmountSheet } from "../components/custom-amount-sheet";
import { QuickAdd } from "../components/quick-add";
import { UndoPill, type UndoTarget } from "../components/undo-pill";
import { WaterHero } from "../components/water-hero";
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
			{today && settings && (
				<div className="flex flex-1 flex-col justify-between gap-10 pt-14 pb-16">
					<WaterHero total={today.total} goal={today.goal} />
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
