import { PartyPopper } from "lucide-react";
import {
	AnimatePresence,
	motion,
	useAnimate,
	useMotionValue,
	useTransform,
} from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { AnimatedNumber } from "./animated-number";
import { BODY, CREST, crestImage, useWater, WAVE } from "./water";

const HALF = CREST / 2;

// Bugünün toplamı ve kalan miktar; yazının su altında kalan kısmı beyazdır.
export function WaterHero({ total, goal }: { total: number; goal: number }) {
	const reached = total >= goal;
	const { surface, front } = useWater();

	// Beyaz kopyanın ekran üstünden uzaklığı (dönüşümler hariç).
	const ref = useRef<HTMLDivElement>(null);
	const top = useMotionValue(0);
	useLayoutEffect(() => {
		const measure = () => {
			let y = 0;
			for (let el = ref.current as HTMLElement | null; el; ) {
				y += el.offsetTop;
				el = el.offsetParent as HTMLElement | null;
			}
			top.set(y);
		};
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [top]);

	// Maske, arkadaki ön dalgayla aynı döşeme ve fazda: dalga yazıyı tam keser.
	const maskPosition = useTransform(() => {
		const s = surface.get();
		const t = top.get();
		return `${-front.get()}px calc(${s} - ${HALF + t}px), 0 calc(${s} + ${BODY - HALF - t}px)`;
	});

	// Hedefe bu oturumda ulaşıldıysa kısa bir kutlama; sayfa açılışında değil.
	const [scope, animate] = useAnimate();
	const wasReached = useRef<boolean | null>(null);
	useEffect(() => {
		if (wasReached.current === false && reached) {
			animate(
				scope.current,
				{ scale: [1, 1.12, 0.97, 1] },
				{ duration: 0.7, ease: "easeOut" },
			);
		}
		wasReached.current = reached;
	}, [reached, animate, scope]);

	return (
		<div
			ref={scope}
			role="img"
			aria-label={`${total} ml, ${reached ? "hedefe ulaştın" : `kalan ${goal - total} ml`}`}
			className="relative"
		>
			<HeroText total={total} goal={goal} tone="dry" />
			<motion.div
				ref={ref}
				aria-hidden
				className="absolute inset-0"
				style={{
					maskImage: `${crestImage("#000")}, linear-gradient(#000, #000)`,
					maskSize: `${WAVE}px ${CREST}px, 100% 200vh`,
					maskRepeat: "repeat-x, no-repeat",
					maskPosition,
				}}
			>
				<HeroText total={total} goal={goal} tone="wet" />
			</motion.div>
		</div>
	);
}

function HeroText({
	total,
	goal,
	tone,
}: {
	total: number;
	goal: number;
	tone: "dry" | "wet";
}) {
	const reached = total >= goal;
	const wet = tone === "wet";

	return (
		<div className="flex flex-col items-center">
			<p
				className={`flex items-baseline gap-1.5 ${wet ? "text-on-water" : "text-primary"}`}
			>
				<AnimatedNumber
					value={total}
					className="text-7xl font-bold tabular-nums tracking-tight"
				/>
				<span className="text-2xl font-semibold">ml</span>
			</p>
			<div className="relative mt-2 flex h-6 w-full justify-center">
				<AnimatePresence mode="popLayout" initial={false}>
					{reached ? (
						<motion.p
							key="reached"
							className={`flex items-center gap-2 text-base font-semibold ${wet ? "text-on-water" : "text-primary"}`}
							initial={{ opacity: 0, y: 10, scale: 0.9 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: -10, scale: 0.9 }}
							transition={{ type: "spring", bounce: 0.4 }}
						>
							<PartyPopper className="size-4" strokeWidth={2.4} />
							Hedefe ulaştın
						</motion.p>
					) : (
						<motion.p
							key="remaining"
							className={`text-base font-medium ${wet ? "text-on-water/85" : "text-on-surface-variant"}`}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							transition={{ type: "spring", bounce: 0.3 }}
						>
							Kalan{" "}
							<AnimatedNumber
								value={Math.max(goal - total, 0)}
								className="tabular-nums"
							/>{" "}
							ml
						</motion.p>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
