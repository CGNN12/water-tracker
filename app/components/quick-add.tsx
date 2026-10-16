import { Droplet, Plus } from "lucide-react";
import { motion } from "motion/react";

const capsule =
	"flex h-14 items-center justify-center gap-2 rounded-full bg-surface px-5 text-base font-semibold shadow-surface";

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
				<motion.button
					// biome-ignore lint/suspicious/noArrayIndexKey: aynı miktar iki kapsülde olabilir
					key={`${index}-${ml}`}
					type="button"
					className={`${capsule} text-foreground`}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.05 * index, type: "spring", bounce: 0.3 }}
					whileTap={{ scale: 0.92 }}
					onClick={() => onAdd(ml)}
				>
					<Droplet className="size-4 text-accent" strokeWidth={2.4} />
					{ml} ml
				</motion.button>
			))}
			<motion.button
				type="button"
				className={`${capsule} text-accent`}
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{
					delay: 0.05 * amounts.length,
					type: "spring",
					bounce: 0.3,
				}}
				whileTap={{ scale: 0.92 }}
				onClick={onCustom}
			>
				<Plus className="size-4" strokeWidth={2.6} />
				Özel
			</motion.button>
		</div>
	);
}
