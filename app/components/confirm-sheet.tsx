import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

// Alttan açılan, kenarlara değmeyen onay paneli.
export function ConfirmSheet({
	open,
	title,
	children,
	confirmLabel,
	onConfirm,
	onCancel,
}: {
	open: boolean;
	title: string;
	children?: ReactNode;
	confirmLabel: string;
	onConfirm: () => void;
	onCancel: () => void;
}) {
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open, onCancel]);

	return createPortal(
		<AnimatePresence>
			{open && (
				<>
					<motion.div
						key="scrim"
						className="fixed inset-0 z-[60] bg-foreground/15 backdrop-blur-[2px]"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={onCancel}
					/>
					<motion.div
						key="sheet"
						role="alertdialog"
						aria-label={title}
						className="fixed inset-x-4 bottom-[max(env(safe-area-inset-bottom),1rem)] z-[61] mx-auto max-w-sm rounded-[2rem] bg-surface p-6 shadow-overlay"
						initial={{ y: "120%", opacity: 0.5 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: "120%", opacity: 0.5 }}
						transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
					>
						<p className="text-center text-lg font-semibold text-foreground">
							{title}
						</p>
						{children}
						<div className="mt-6 flex gap-3">
							<motion.button
								type="button"
								className="h-12 flex-1 rounded-full bg-default font-semibold text-muted"
								whileTap={{ scale: 0.95 }}
								onClick={onCancel}
							>
								Vazgeç
							</motion.button>
							<motion.button
								type="button"
								className="h-12 flex-1 rounded-full bg-danger font-semibold text-danger-foreground"
								whileTap={{ scale: 0.95 }}
								onClick={onConfirm}
							>
								{confirmLabel}
							</motion.button>
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>,
		document.body,
	);
}
