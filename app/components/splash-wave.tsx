import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const CREST = 20;
const DROP = "M50 20C50 20 30 44 30 59a20 20 0 0 0 40 0C70 44 50 20 50 20Z";
// 400 birimde 8 dalga; yarısı kadar kayınca başa döner.
const crest = `M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 T250 10 T300 10 T350 10 T400 10 V${CREST} H0 Z`;

// Su yüzeyinin konumu: 0'da ekranın altında gizli, 1'de ekranı tamamen kaplıyor.
// index.html derleme sırasında üretildiği için window yerine CSS birimleri.
const surface = (level: number) =>
	`calc(${1 - level} * (100dvh + ${CREST * 2}px) - ${level * CREST}px)`;

function Drop({ className }: { className: string }) {
	return (
		<svg viewBox="0 0 100 100" className={`size-28 ${className}`} aria-hidden>
			<path d={DROP} fill="currentColor" />
		</svg>
	);
}

// Soğuk açılışta ekranı alttan dolduran dalga; dolunca su aşağı çekilir.
export function SplashWave() {
	const [done, setDone] = useState(false);
	const level = useMotionValue(0);
	const y = useTransform(level, surface);
	const counterY = useTransform(level, (l) => `calc(-1 * ${surface(l)})`);
	const backdrop = useMotionValue(1);
	const drop = useMotionValue(1);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			await animate(level, 1, { duration: 1.2, ease: [0.45, 0, 0.25, 1] });
			if (cancelled) return;
			// Ekran tamamen mavi: arka planı kaldırmak fark edilmez.
			backdrop.set(0);
			await animate(drop, 0, { duration: 0.15 });
			if (cancelled) return;
			await animate(level, 0, { duration: 0.6, ease: [0.55, 0, 0.75, 0.3] });
			if (!cancelled) setDone(true);
		})();
		return () => {
			cancelled = true;
		};
	}, [level, backdrop, drop]);

	if (done) return null;

	return (
		<div aria-hidden className="fixed inset-0 z-[60] overflow-hidden">
			<motion.div
				className="absolute inset-0 flex items-center justify-center bg-background"
				style={{ opacity: backdrop }}
			>
				<Drop className="text-accent" />
			</motion.div>
			<motion.div
				className="absolute inset-x-0 top-0 h-[calc(100dvh+40px)]"
				style={{ y }}
			>
				<motion.svg
					viewBox={`0 0 400 ${CREST}`}
					preserveAspectRatio="none"
					className="absolute bottom-full left-0 h-5 w-[200%] text-accent"
					animate={{ x: ["0%", "-50%"] }}
					transition={{ duration: 1.6, ease: "linear", repeat: Infinity }}
				>
					<path d={crest} fill="currentColor" />
				</motion.svg>
				<div className="absolute inset-0 overflow-hidden bg-accent">
					<motion.div
						className="absolute inset-x-0 top-0 flex h-dvh items-center justify-center"
						style={{ y: counterY, opacity: drop }}
					>
						<Drop className="text-white" />
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
}
