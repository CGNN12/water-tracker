import { Undo2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
		<div className="pointer-events-none fixed inset-x-0 bottom-[calc(max(env(safe-area-inset-bottom),1.25rem)+4.75rem)] z-40 flex justify-center px-5">
			<AnimatePresence mode="popLayout">
				{target && (
					<motion.div
						key={target.id}
						className="pointer-events-auto relative flex items-center gap-1 rounded-full bg-surface py-2 pr-2 pl-5 text-sm font-medium text-foreground shadow-overlay"
						initial={{ opacity: 0, y: 16, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 10, scale: 0.9 }}
						transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
					>
						<span className="pr-2">+{target.amount} ml eklendi</span>
						<motion.button
							type="button"
							className="flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 font-semibold text-accent-foreground"
							whileTap={{ scale: 0.92 }}
							onClick={onUndo}
						>
							<Undo2 className="size-4" strokeWidth={2.4} />
							Geri al
						</motion.button>
						<ProgressEdge duration={duration} />
					</motion.div>
				)}
			</AnimatePresence>
		</div>,
		document.body,
	);
}

const STROKE = 3;

// Kalan süre: kapsülün alt kıvrımını izler; sol uç sabit, sağdan sola kısalır.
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

	let d = "";
	if (size) {
		const half = STROKE / 2;
		const r = size.h / 2 - half;
		const cy = size.h / 2;
		const bottom = size.h - half;
		d = `M${half} ${cy} A${r} ${r} 0 0 0 ${half + r} ${bottom} H${size.w - half - r} A${r} ${r} 0 0 0 ${size.w - half} ${cy}`;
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
						stroke="var(--accent)"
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
