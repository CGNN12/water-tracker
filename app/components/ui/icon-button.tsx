import type { LucideIcon } from "lucide-react";
import { type HTMLMotionProps, motion } from "motion/react";
import { controlHeights } from "../../motion";
import { PressLayer, usePress } from "./press";

export type IconButtonVariant = "standard" | "tonal" | "filled" | "danger";

const variants: Record<IconButtonVariant, string> = {
	standard: "text-on-surface-variant",
	tonal: "bg-secondary-container text-on-secondary-container",
	filled: "bg-primary text-on-primary",
	danger: "bg-error-container text-on-error-container",
};

const submergedVariants: Record<IconButtonVariant, string> = {
	standard: "text-on-water",
	tonal: "bg-water-container text-on-water submerged-outline",
	filled: "bg-on-water text-primary",
	danger: "bg-water-container text-on-water submerged-outline",
};

export type IconButtonProps = Omit<
	HTMLMotionProps<"button">,
	"children" | "aria-label"
> & {
	icon: LucideIcon;
	// Erişilebilir ad zorunlu: ikonun yanında metin yok.
	label: string;
	variant?: IconButtonVariant;
	submerged?: boolean;
};

// Görünür daire 40px; dokunma alanı görünmez dolguyla touch-min (48px).
export function IconButton({
	icon: Icon,
	label,
	variant = "standard",
	submerged = false,
	disabled,
	className = "",
	type = "button",
	...props
}: IconButtonProps) {
	const height = controlHeights.icon;
	const { pressed, radius, tapHandlers } = usePress({
		height,
		disabled: !!disabled,
	});

	return (
		<motion.button
			type={type}
			aria-label={label}
			disabled={disabled}
			className={`inline-flex size-touch-min shrink-0 items-center justify-center disabled:opacity-40 ${className}`}
			{...tapHandlers}
			{...props}
		>
			<motion.span
				className={`relative flex items-center justify-center overflow-hidden transition-colors duration-300 ${submerged ? submergedVariants[variant] : variants[variant]}`}
				style={{ width: height, height, borderRadius: radius }}
			>
				<PressLayer pressed={pressed} />
				<Icon className="size-5" strokeWidth={2.2} />
			</motion.span>
		</motion.button>
	);
}
