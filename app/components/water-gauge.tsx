import { motion, useAnimate, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { AnimatedNumber } from "./animated-number";

const SIZE = 200;
const WAVELENGTH = 100;

// Dalga tepesi y=0'da; altı kabın dibine kadar dolu.
const wave = `M0 0 Q${WAVELENGTH / 4} -7 ${WAVELENGTH / 2} 0 T${WAVELENGTH} 0 T${WAVELENGTH * 1.5} 0 T${WAVELENGTH * 2} 0 T${WAVELENGTH * 2.5} 0 T${WAVELENGTH * 3} 0 T${WAVELENGTH * 3.5} 0 T${WAVELENGTH * 4} 0 V${SIZE + 20} H0 Z`;

const colors = {
	water: { back: "#b9dcff", front: "#5fb0ff" },
	reached: { back: "#b5ecdf", front: "#3fcaa8" },
};

export function WaterGauge({ total, goal }: { total: number; goal: number }) {
	const reached = total >= goal;
	const level = useSpring(0, { stiffness: 45, damping: 14 });
	// Boşken dalga görünmez, doluyken kabın üstünden taşmaz.
	const y = useTransform(level, (l) => SIZE + 8 - l * (SIZE + 16));
	const palette = reached ? colors.reached : colors.water;

	useEffect(() => {
		level.set(Math.min(total / goal, 1));
	}, [level, total, goal]);

	// Hedefe bu oturumda ulaşıldıysa kısa bir kutlama; sayfa açılışında değil.
	const [scope, animate] = useAnimate();
	const wasReached = useRef<boolean | null>(null);
	useEffect(() => {
		if (wasReached.current === false && reached) {
			animate(
				scope.current,
				{ scale: [1, 1.08, 0.98, 1] },
				{ duration: 0.7, ease: "easeOut" },
			);
		}
		wasReached.current = reached;
	}, [reached, animate, scope]);

	return (
		<div ref={scope} className="relative mx-auto size-64">
			<motion.div
				aria-hidden
				className="absolute inset-0 rounded-full"
				animate={{
					boxShadow: reached
						? "0 18px 50px -14px rgb(63 202 168 / 0.55)"
						: "0 18px 50px -14px rgb(59 158 255 / 0.4)",
				}}
				transition={{ duration: 0.8 }}
			/>
			<svg
				viewBox={`0 0 ${SIZE} ${SIZE}`}
				className="relative size-full rounded-full bg-surface"
				aria-hidden
			>
				<defs>
					<clipPath id="gauge-clip">
						<circle cx={SIZE / 2} cy={SIZE / 2} r={SIZE / 2 - 6} />
					</clipPath>
				</defs>
				<g clipPath="url(#gauge-clip)">
					<motion.g style={{ y }}>
						<motion.path
							d={wave}
							animate={{ x: [-WAVELENGTH, 0], fill: palette.back }}
							transition={{
								x: { duration: 4.5, ease: "linear", repeat: Infinity },
								fill: { duration: 0.8 },
							}}
						/>
						<motion.path
							d={wave}
							animate={{ x: [0, -WAVELENGTH], fill: palette.front }}
							style={{ translateY: 5 }}
							transition={{
								x: { duration: 3, ease: "linear", repeat: Infinity },
								fill: { duration: 0.8 },
							}}
						/>
					</motion.g>
				</g>
			</svg>
			<div
				role="img"
				aria-label={`${total} / ${goal} ml`}
				className="absolute inset-0 flex flex-col items-center justify-center"
			>
				<p className="flex items-baseline gap-1 text-foreground">
					<AnimatedNumber
						value={total}
						className="text-5xl font-semibold tabular-nums tracking-tight"
					/>
					<span className="text-lg font-medium">ml</span>
				</p>
				<p className="mt-1 text-sm font-medium text-foreground/60">
					/ {goal.toLocaleString("tr-TR")} ml
				</p>
			</div>
		</div>
	);
}
