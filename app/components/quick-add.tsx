import { Droplet, type LucideIcon, Plus } from "lucide-react";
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
					icon={Droplet}
					iconStroke={2.4}
					dryText="text-foreground"
					onClick={() => onAdd(ml)}
				>
					{ml} ml
				</Capsule>
			))}
			<Capsule
				index={amounts.length}
				icon={Plus}
				iconStroke={2.6}
				dryText="text-accent"
				onClick={onCustom}
			>
				Özel
			</Capsule>
		</div>
	);
}

// Su altındayken saydam, yalnızca beyaz çerçeveli; metin ve ikon beyaz.
function Capsule({
	index,
	icon: Icon,
	iconStroke,
	dryText,
	onClick,
	children,
}: {
	index: number;
	icon: LucideIcon;
	iconStroke: number;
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
			className={`flex h-14 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold transition-[color,background-color,box-shadow,outline-color] duration-300 ${
				submerged
					? "bg-transparent text-white outline-[1.5px] outline-white/80 outline-solid -outline-offset-[1.5px]"
					: `glass shadow-surface ${dryText}`
			}`}
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.05 * index, type: "spring", bounce: 0.3 }}
			whileTap={{ scale: 0.92 }}
			onClick={onClick}
		>
			<Icon
				className={`size-4 transition-colors duration-300 ${submerged ? "text-white" : "text-accent"}`}
				strokeWidth={iconStroke}
			/>
			{children}
		</motion.button>
	);
}
