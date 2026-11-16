import { Undo2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "./ui/button";

export interface UndoTarget {
	id: number;
	amount: number;
}

// Navigasyonun hemen üstünde yüzer.
export function UndoPill({
	target,
	duration,
	onUndo,
}: {
	target: UndoTarget | null;
	duration: number;
	onUndo: () => void;
}) {
	return createPortal(
		<div className="pointer-events-none fixed inset-x-0 bottom-[calc(max(env(safe-area-inset-bottom),var(--space-5))+var(--spacing-touch-min)+var(--space-3)+var(--space-4))] z-40 flex justify-center px-5">
			<AnimatePresence mode="popLayout">
				{target && (
					<motion.div
						key={target.id}
						className="pointer-events-auto relative flex items-center gap-1 rounded-shape-full bg-surface-high py-1 pr-1 pl-5 text-sm font-medium text-on-surface shadow-elevation-2"
						initial={{ opacity: 0, y: 16, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 10, scale: 0.9 }}
						transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
					>
						<span className="pr-2">+{target.amount} ml eklendi</span>
						<Button onClick={onUndo}>
							<Undo2 className="size-4" strokeWidth={2.4} />
							Geri al
						</Button>
						<ProgressEdge duration={duration} />
					</motion.div>
				)}
			</AnimatePresence>
		</div>,
		document.body,
	);
}

const STROKE = 3;

// Kalan süre: kapsülün tabanında; sol uç sabit, sağ alttan sol alta kısalır.
function ProgressEdge({ duration }: { duration: number }) {
	const ref = useRef<HTMLSpanElement>(null);
	const [size, setSize] = useState<{ w: number; h: number } | null>(null);

	// offset* ölçüsü giriş animasyonundaki ölçekten etkilenmez.
	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	// Yalnızca düz taban: kıvrımların başladığı noktalar arasında.
	let d = "";
	if (size) {
		const bottom = size.h - STROKE / 2;
		d = `M${size.h / 2} ${bottom} H${size.w - size.h / 2}`;
	}

	return (
		<span
			ref={ref}
			aria-hidden
			className="pointer-events-none absolute inset-0"
		>
			{size && (
				<svg
					aria-hidden
					className="absolute inset-0 overflow-visible"
					width={size.w}
					height={size.h}
				>
					<motion.path
						d={d}
						fill="none"
						stroke="var(--color-primary)"
						strokeWidth={STROKE}
						strokeLinecap="round"
						initial={{ pathLength: 1 }}
						animate={{ pathLength: 0 }}
						transition={{ duration: duration / 1000, ease: "linear" }}
					/>
				</svg>
			)}
		</span>
	);
}
