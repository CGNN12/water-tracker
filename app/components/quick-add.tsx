import { Droplet, type LucideIcon, Plus } from "lucide-react";
import { type ReactNode, useRef } from "react";
import { enter, staggerDelay } from "../motion";
import { Button } from "./ui/button";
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
					onClick={() => onAdd(ml)}
				>
					{ml} ml
				</Capsule>
			))}
			<Capsule
				index={amounts.length}
				icon={Plus}
				iconStroke={2.6}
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
	onClick,
	children,
}: {
	index: number;
	icon: LucideIcon;
	iconStroke: number;
	onClick: () => void;
	children: ReactNode;
}) {
	const ref = useRef<HTMLButtonElement>(null);
	const submerged = useSubmerged(ref);

	return (
		<Button
			ref={ref}
			variant="container"
			size="lg"
			submerged={submerged}
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ ...enter, delay: staggerDelay(index) }}
			onClick={onClick}
		>
			<Icon className="size-4" strokeWidth={iconStroke} />
			{children}
		</Button>
	);
}
