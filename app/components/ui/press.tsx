// Basma tepkisi: hap → basılı köşe (ölçek yok) + %10 basılı durum katmanı.
import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useState } from "react";
import { pillRadius, press, springs, statePressedOpacity } from "../../motion";

// Basılıyken köşe yarıçapını yayla değiştirir. Dönen `radius` style'a verilir;
// böylece bileşenin kendi `animate` prop'u kullanıcıya serbest kalır.
export function usePress({
	height,
	large = false,
	disabled = false,
}: {
	height: number;
	large?: boolean;
	disabled?: boolean;
}) {
	const [down, setDown] = useState(false);
	const pressed = down && !disabled;
	const rest = pillRadius(height);
	const radius = useMotionValue(rest);

	useEffect(() => {
		const target = pressed ? (large ? press.radiusLarge : press.radius) : rest;
		const controls = animate(radius, target, press.transition);
		return () => controls.stop();
	}, [pressed, large, rest, radius]);

	return {
		pressed,
		radius,
		tapHandlers: {
			onTapStart: () => setDown(true),
			onTap: () => setDown(false),
			onTapCancel: () => setDown(false),
		},
	};
}

// Üstündeki `on-*` renginin (currentColor) %10'u.
export function PressLayer({ pressed }: { pressed: boolean }) {
	return (
		<motion.span
			aria-hidden
			className="pointer-events-none absolute inset-0 bg-current"
			initial={false}
			animate={{ opacity: pressed ? statePressedOpacity : 0 }}
			transition={springs.effectsFast}
		/>
	);
}
