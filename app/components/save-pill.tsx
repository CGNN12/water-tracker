import { Check, Save } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";

const spring = { type: "spring", bounce: 0.3, duration: 0.4 } as const;

// Navigasyonun hemen üstünde yüzer; kaydedince kısa süre "Kaydedildi" gösterir.
export function SavePill({
	state,
	onSave,
}: {
	state: "hidden" | "dirty" | "saved";
	onSave: () => void;
}) {
	const saved = state === "saved";

	return createPortal(
		<div className="pointer-events-none fixed inset-x-0 bottom-[calc(max(env(safe-area-inset-bottom),1.25rem)+4.75rem)] z-40 flex justify-center px-5">
			<AnimatePresence>
				{state !== "hidden" && (
					<motion.button
						key="save"
						type="button"
						layout
						disabled={saved}
						className="pointer-events-auto flex h-12 items-center gap-2 overflow-hidden rounded-full px-6 text-sm font-semibold shadow-overlay backdrop-blur-[18px] backdrop-saturate-[1.6]"
						initial={{ opacity: 0, y: 16, scale: 0.9 }}
						animate={{
							opacity: 1,
							y: 0,
							scale: 1,
							backgroundColor: saved
								? "rgb(255 255 255 / 0.62)"
								: "var(--accent)",
							color: saved ? "#20a585" : "var(--accent-foreground)",
						}}
						exit={{ opacity: 0, y: 10, scale: 0.9 }}
						transition={spring}
						whileTap={saved ? undefined : { scale: 0.92 }}
						onClick={onSave}
					>
						<AnimatePresence mode="popLayout" initial={false}>
							<motion.span
								key={state}
								layout="position"
								className="flex items-center gap-2 whitespace-nowrap"
								initial={{ y: 18, opacity: 0 }}
								animate={{ y: 0, opacity: 1 }}
								exit={{ y: -18, opacity: 0 }}
								transition={spring}
							>
								{saved ? (
									<Check className="size-4" strokeWidth={3} />
								) : (
									<Save className="size-4" strokeWidth={2.4} />
								)}
								{saved ? "Kaydedildi" : "Kaydet"}
							</motion.span>
						</AnimatePresence>
					</motion.button>
				)}
			</AnimatePresence>
		</div>,
		document.body,
	);
}
