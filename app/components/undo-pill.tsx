import { Undo2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";

export interface UndoTarget {
	id: number;
	amount: number;
}

// Navigasyonun hemen üstünde yüzer.
export function UndoPill({
	target,
	duration,
	onUndo,
}: {
	target: UndoTarget | null;
	duration: number;
	onUndo: () => void;
}) {
	return createPortal(
		<div className="pointer-events-none fixed inset-x-0 bottom-[calc(max(env(safe-area-inset-bottom),1.25rem)+4.75rem)] z-40 flex justify-center px-5">
			<AnimatePresence mode="popLayout">
				{target && (
					<motion.div
						key={target.id}
						className="pointer-events-auto relative flex items-center gap-1 rounded-full bg-surface py-2 pr-2 pl-5 text-sm font-medium text-foreground shadow-overlay"
						initial={{ opacity: 0, y: 16, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 10, scale: 0.9 }}
						transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
					>
						<span className="pr-2">+{target.amount} ml eklendi</span>
						<motion.button
							type="button"
							className="flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 font-semibold text-accent-foreground"
							whileTap={{ scale: 0.92 }}
							onClick={onUndo}
						>
							<Undo2 className="size-4" strokeWidth={2.4} />
							Geri al
						</motion.button>
						{/* Kalan süre: sol uç sabit, sağ uç sola doğru kısalır. */}
						<motion.span
							aria-hidden
							className="absolute bottom-0.5 left-5 h-[3px] rounded-full bg-accent"
							initial={{ width: "calc(100% - 2.5rem)" }}
							animate={{ width: "0%" }}
							transition={{ duration: duration / 1000, ease: "linear" }}
						/>
					</motion.div>
				)}
			</AnimatePresence>
		</div>,
		document.body,
	);
}
