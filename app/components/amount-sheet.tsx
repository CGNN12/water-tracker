import { Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { IconButton } from "./ui/icon-button";
import { Sheet } from "./ui/sheet";

const MAX_DIGITS = 4;

// Miktar girme paneli: özel miktar, günlük hedef ve kapsül düzenleme.
export function AmountSheet({
	open,
	title,
	initial,
	confirmLabel = "Tamam",
	validate,
	onConfirm,
	onClose,
	onDelete,
	deleteDisabled,
}: {
	open: boolean;
	title: string;
	initial: number | null;
	confirmLabel?: string;
	// Hata metni döner; geçerliyse null.
	validate?: (ml: number) => string | null;
	onConfirm: (ml: number) => void;
	onClose: () => void;
	onDelete?: () => void;
	deleteDisabled?: boolean;
}) {
	const [value, setValue] = useState("");
	const amount = Number(value);
	const error = value && validate ? validate(amount) : null;
	const valid = Number.isInteger(amount) && amount > 0 && !error;

	useEffect(() => {
		if (open) setValue(initial ? String(initial) : "");
	}, [open, initial]);

	const submit = (e: FormEvent) => {
		e.preventDefault();
		if (valid) onConfirm(amount);
	};

	return (
		<Sheet open={open} onClose={onClose} title={title} onSubmit={submit}>
			<Field
				inputMode="numeric"
				pattern="[0-9]*"
				placeholder="0"
				aria-label="Miktar (ml)"
				value={value}
				onFocus={(e) => e.target.select()}
				onChange={(e) =>
					setValue(e.target.value.replace(/\D/g, "").slice(0, MAX_DIGITS))
				}
				suffix={<span className="text-xl">ml</span>}
				containerClassName="mt-5 h-16 justify-center"
				className="w-28 flex-none text-right text-4xl font-semibold tabular-nums"
			/>
			<AnimatePresence initial={false}>
				{error && (
					<motion.p
						key="error"
						className="overflow-hidden text-center text-sm font-medium text-error"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
					>
						<span className="block pt-3">{error}</span>
					</motion.p>
				)}
			</AnimatePresence>
			<div className="mt-5 flex items-center gap-3">
				{onDelete && (
					<IconButton
						icon={Trash2}
						label="Sil"
						variant="danger"
						disabled={deleteDisabled}
						onClick={onDelete}
					/>
				)}
				<Button variant="tonal" className="flex-1" onClick={onClose}>
					Vazgeç
				</Button>
				<Button type="submit" disabled={!valid} className="flex-1">
					{confirmLabel}
				</Button>
			</div>
		</Sheet>
	);
}
