import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CREST, FRONT, surfaceAt, useWater, WaveLayer } from "./water";

const DROP = "M50 20C50 20 30 44 30 59a20 20 0 0 0 40 0C70 44 50 20 50 20Z";
// Bugünkü seviye bu süre içinde yüklenmezse su tamamen çekilir.
const FRACTION_WAIT_MS = 1000;

function Drop({ className }: { className: string }) {
	return (
		<svg viewBox="0 0 100 100" className={`size-28 ${className}`} aria-hidden>
			<path d={DROP} fill="currentColor" />
		</svg>
	);
}

// Soğuk açılışta ekranı alttan dolduran dalga; dolunca su bugünkü seviyeye
// çekilir, sonra açılış katmanı solar ve altındaki aynı su görünür kalır.
export function SplashWave() {
	const { fraction, front } = useWater();
	const fractionRef = useRef(fraction);
	fractionRef.current = fraction;

	const [done, setDone] = useState(false);
	const level = useMotionValue(0);
	const surface = useTransform(level, surfaceAt);
	// Damla katmanı gövdenin üstünden başlar; ekrana göre sabit kalsın diye geri kaydırılır.
	const counterY = useTransform(
		surface,
		(s) => `calc(-1 * (${s} + ${CREST / 2}px))`,
	);
	const backdrop = useMotionValue(1);
	const drop = useMotionValue(1);
	const opacity = useMotionValue(1);

	useEffect(() => {
		let cancelled = false;
		const waitForFraction = async () => {
			const start = performance.now();
			while (
				fractionRef.current === undefined &&
				performance.now() - start < FRACTION_WAIT_MS
			) {
				await new Promise((r) => setTimeout(r, 50));
			}
			return fractionRef.current ?? 0;
		};

		(async () => {
			await animate(level, 1, { duration: 1.2, ease: [0.45, 0, 0.25, 1] });
			if (cancelled) return;
			// Ekran tamamen mavi: arka planı kaldırmak fark edilmez.
			backdrop.set(0);
			await animate(drop, 0, { duration: 0.15 });
			const target = await waitForFraction();
			if (cancelled) return;
			if (target < 1) {
				await animate(level, target, {
					duration: 0.6 * (1 - target) + 0.15,
					ease: [0.55, 0, 0.75, 0.3],
				});
				if (cancelled) return;
			}
			// Altta aynı yerde aynı dalga var: solarken yalnızca içerik belirir.
			await animate(opacity, 0, { duration: 0.3, ease: "easeOut" });
			if (!cancelled) setDone(true);
		})();
		return () => {
			cancelled = true;
		};
	}, [level, backdrop, drop, opacity]);

	if (done) return null;

	return (
		<motion.div
			aria-hidden
			className="fixed inset-0 z-[60] overflow-hidden"
			style={{ opacity }}
		>
			<motion.div
				className="absolute inset-0 flex items-center justify-center bg-background"
				style={{ opacity: backdrop }}
			>
				<Drop className="text-accent" />
			</motion.div>
			<WaveLayer surface={surface} phase={front} color={FRONT}>
				<motion.div
					className="absolute inset-x-0 top-0 flex h-dvh items-center justify-center"
					style={{ y: counterY, opacity: drop }}
				>
					<Drop className="text-white" />
				</motion.div>
			</WaveLayer>
		</motion.div>
	);
}
