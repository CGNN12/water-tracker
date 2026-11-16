import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
	BACK,
	BACK_RISE,
	CREST,
	FRONT,
	surfaceAt,
	useWater,
	WaveLayer,
} from "./water";

const DROP = "M50 20C50 20 30 44 30 59a20 20 0 0 0 40 0C70 44 50 20 50 20Z";
// Bugünkü seviye bu süre içinde yüklenmezse su tamamen çekilir.
const FRACTION_WAIT_MS = 1000;
const RECEDE_S = 0.9;
// Solma, çekilmenin bu kısmı geçince başlar ve onunla üst üste biner.
const FADE_AT = 0.65;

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
	const { fraction, front, back } = useWater();
	const fractionRef = useRef(fraction);
	fractionRef.current = fraction;

	const [done, setDone] = useState(false);
	const level = useMotionValue(0);
	const surface = useTransform(level, surfaceAt);
	const backSurface = useTransform(
		surface,
		(s) => `calc(${s} - ${BACK_RISE}px)`,
	);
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
			// Yavaşça başlayıp hızlanır, hedefe yaklaşırken yavaşlayarak oturur.
			const recede =
				target < 1
					? animate(level, target, {
							duration: RECEDE_S,
							ease: [0.65, 0, 0.35, 1],
						})
					: Promise.resolve();
			await new Promise((r) =>
				setTimeout(r, target < 1 ? RECEDE_S * FADE_AT * 1000 : 0),
			);
			if (cancelled) return;
			// Altta aynı yerde aynı dalga var: solarken yalnızca içerik belirir.
			await Promise.all([
				recede,
				animate(opacity, 0, { duration: 0.45, ease: "easeInOut" }),
			]);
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
				<Drop className="text-primary" />
			</motion.div>
			<WaveLayer surface={backSurface} phase={back} color={BACK} />
			<WaveLayer surface={surface} phase={front} color={FRONT}>
				<motion.div
					className="absolute inset-x-0 top-0 flex h-dvh items-center justify-center"
					style={{ y: counterY, opacity: drop }}
				>
					<Drop className="text-on-water" />
				</motion.div>
			</WaveLayer>
		</motion.div>
	);
}
