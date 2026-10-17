import { Droplet, Plus } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useSubmerged } from "./water";

export function QuickAdd({
	amounts,
	onAdd,
	onCustom,
}: {
	amounts: number[];
	onAdd: (ml: number) => void;
	onCustom: () => void;
}) {
	return (
		<div className="flex flex-wrap justify-center gap-3">
			{amounts.map((ml, index) => (
				<Capsule
					// biome-ignore lint/suspicious/noArrayIndexKey: aynı miktar iki kapsülde olabilir
					key={`${index}-${ml}`}
					index={index}
					dryText="text-foreground"
					onClick={() => onAdd(ml)}
				>
					<Droplet className="size-4 text-accent" strokeWidth={2.4} />
					{ml} ml
				</Capsule>
			))}
			<Capsule index={amounts.length} dryText="text-accent" onClick={onCustom}>
				<Plus className="size-4 text-accent" strokeWidth={2.6} />
				Özel
			</Capsule>
		</div>
	);
}

// Su altındayken metin beyaz; ikonlar mavi kalır.
function Capsule({
	index,
	dryText,
	onClick,
	children,
}: {
	index: number;
	dryText: string;
	onClick: () => void;
	children: ReactNode;
}) {
	const ref = useRef<HTMLButtonElement>(null);
	const submerged = useSubmerged(ref);

	return (
		<motion.button
			ref={ref}
			type="button"
			className={`flex h-14 items-center justify-center gap-2 rounded-full glass px-5 text-base font-semibold shadow-surface transition-colors duration-300 ${
				submerged ? "text-white" : dryText
			}`}
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.05 * index, type: "spring", bounce: 0.3 }}
			whileTap={{ scale: 0.92 }}
			onClick={onClick}
		>
			{children}
		</motion.button>
	);
}
