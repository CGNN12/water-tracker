import { type HTMLMotionProps, motion } from "motion/react";
import type { ReactNode } from "react";
import { controlHeights } from "../../motion";
import { PressLayer, usePress } from "./press";

export type ButtonVariant =
	| "filled"
	| "tonal"
	| "container"
	| "danger"
	| "dangerTonal";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
	filled: "bg-primary text-on-primary",
	tonal: "bg-secondary-container text-on-secondary-container",
	container: "bg-primary-container text-on-primary-container",
	danger: "bg-error text-on-error",
	dangerTonal: "bg-error-container text-on-error-container",
};

// Su altı: Kaydet gibi ana eylem beyaz dolu + primary yazı; diğerleri saydam +
// beyaz kenar çizgisi + beyaz yazı.
const submergedVariants: Record<ButtonVariant, string> = {
	filled: "bg-on-water text-primary",
	tonal: "bg-water-container text-on-water submerged-outline",
	container: "bg-water-container text-on-water submerged-outline",
	danger: "bg-water-container text-on-water submerged-outline",
	dangerTonal: "bg-water-container text-on-water submerged-outline",
};

const sizes: Record<ButtonSize, string> = {
	md: "px-6 text-sm",
	lg: "px-6 text-base",
};

export type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
	submerged?: boolean;
	children?: ReactNode;
};

// Hap buton. Basınca köşe hap → shape-md (lg: shape-lg), ölçek yok.
export function Button({
	variant = "filled",
	size = "md",
	submerged = false,
	disabled,
	className = "",
	style,
	type = "button",
	children,
	...props
}: ButtonProps) {
	const height = controlHeights[size];
	const { pressed, radius, tapHandlers } = usePress({
		height,
		large: size === "lg",
		disabled: !!disabled,
	});

	return (
		<motion.button
			type={type}
			disabled={disabled}
			className={`relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-semibold transition-colors duration-300 disabled:opacity-40 ${sizes[size]} ${submerged ? submergedVariants[variant] : variants[variant]} ${className}`}
			style={{ height, borderRadius: radius, ...style }}
			{...tapHandlers}
			{...props}
		>
			<PressLayer pressed={pressed} />
			{children}
		</motion.button>
	);
}
