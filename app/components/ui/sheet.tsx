import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";
import { springs } from "../../motion";

export type SheetProps = {
	open: boolean;
	onClose: () => void;
	// Başlık; ekran okuyucu adı da budur.
	title: string;
	role?: "dialog" | "alertdialog";
	// Verilirse içerik <form> içine alınır (Enter ile gönderim).
	onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
	children?: ReactNode;
};

// Yüzen alttan açılan ekran: dört köşe shape-xl, kenarlara değmez.
// Perdeye dokununca veya Escape ile kapanır.
export function Sheet({
	open,
	onClose,
	title,
	role = "dialog",
	onSubmit,
	children,
}: SheetProps) {
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open, onClose]);

	return createPortal(
		<AnimatePresence>
			{open && (
				<>
					<motion.div
						key="scrim"
						aria-hidden
						className="fixed inset-0 z-[60] bg-on-surface/15 backdrop-blur-xs"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={springs.effectsSlow}
						onClick={onClose}
					/>
					<motion.div
						key="sheet"
						role={role}
						aria-modal
						aria-label={title}
						className="fixed inset-x-4 bottom-[max(env(safe-area-inset-bottom),var(--space-4))] z-[61] mx-auto max-w-sm rounded-shape-xl bg-surface-container p-6 text-on-surface shadow-elevation-3"
						initial={{ y: "120%" }}
						animate={{ y: 0 }}
						exit={{ y: "120%" }}
						transition={springs.spatialSlow}
					>
						<p className="text-center text-lg font-semibold">{title}</p>
						{onSubmit ? <form onSubmit={onSubmit}>{children}</form> : children}
					</motion.div>
				</>
			)}
		</AnimatePresence>,
		document.body,
	);
}
