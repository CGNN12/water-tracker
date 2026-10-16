import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";

const MAX_DIGITS = 4;

// Alttan açılan, kenarlara değmeyen yüzen panel.
export function CustomAmountSheet({
	open,
	onClose,
	onAdd,
}: {
	open: boolean;
	onClose: () => void;
	onAdd: (ml: number) => void;
}) {
	const [value, setValue] = useState("");
	const amount = Number(value);
	const valid = Number.isInteger(amount) && amount > 0;

	useEffect(() => {
		if (open) setValue("");
	}, [open]);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open, onClose]);

	const submit = (e: FormEvent) => {
		e.preventDefault();
		if (valid) onAdd(amount);
	};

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
						onClick={onClose}
					/>
					<motion.form
						key="sheet"
						role="dialog"
						aria-label="Özel miktar"
						onSubmit={submit}
						className="fixed inset-x-4 bottom-[max(env(safe-area-inset-bottom),1rem)] z-[61] mx-auto max-w-sm rounded-[2rem] bg-surface p-6 shadow-overlay"
						initial={{ y: "120%", opacity: 0.5 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: "120%", opacity: 0.5 }}
						transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
					>
						<p className="text-center text-lg font-semibold text-foreground">
							Özel miktar
						</p>
						<label className="mt-5 flex h-16 items-center justify-center gap-2 rounded-full bg-surface-secondary px-6">
							<input
								// biome-ignore lint/a11y/noAutofocus: panel yalnızca giriş için açılıyor
								autoFocus
								inputMode="numeric"
								pattern="[0-9]*"
								placeholder="0"
								aria-label="Miktar (ml)"
								value={value}
								onChange={(e) =>
									setValue(
										e.target.value.replace(/\D/g, "").slice(0, MAX_DIGITS),
									)
								}
								className="w-28 bg-transparent text-right text-4xl font-semibold tabular-nums text-foreground outline-none placeholder:text-muted/50"
							/>
							<span className="text-xl font-medium text-muted">ml</span>
						</label>
						<div className="mt-5 flex gap-3">
							<motion.button
								type="button"
								className="h-12 flex-1 rounded-full bg-default font-semibold text-muted"
								whileTap={{ scale: 0.95 }}
								onClick={onClose}
							>
								Vazgeç
							</motion.button>
							<motion.button
								type="submit"
								disabled={!valid}
								className="h-12 flex-1 rounded-full bg-accent font-semibold text-accent-foreground transition-opacity disabled:opacity-40"
								whileTap={valid ? { scale: 0.95 } : undefined}
							>
								Ekle
							</motion.button>
						</div>
					</motion.form>
				</>
			)}
		</AnimatePresence>,
		document.body,
	);
}
