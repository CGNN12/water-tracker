import type { ReactNode } from "react";
import { Button } from "./ui/button";
import { Sheet } from "./ui/sheet";

// Silme / çıkış onayı: Vazgeç + kırmızı onay.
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
	return (
		<Sheet open={open} onClose={onCancel} title={title} role="alertdialog">
			{children}
			<div className="mt-6 flex gap-3">
				<Button variant="tonal" className="flex-1" onClick={onCancel}>
					Vazgeç
				</Button>
				<Button variant="danger" className="flex-1" onClick={onConfirm}>
					{confirmLabel}
				</Button>
			</div>
		</Sheet>
	);
}
