import { type HTMLMotionProps, motion } from "motion/react";
import type { ReactNode } from "react";

export type CardProps = Omit<HTMLMotionProps<"div">, "children"> & {
	children?: ReactNode;
};

// Tonal zeminli kart: shape-xl, gölgesiz. İçindeki öğeler
// `rounded-card-inner-shape` kullanır (iç = dış − card-padding).
export function Card({ className = "", children, ...props }: CardProps) {
	return (
		<motion.div
			className={`rounded-shape-xl bg-surface-container p-card-padding text-on-surface ${className}`}
			{...props}
		>
			{children}
		</motion.div>
	);
}
