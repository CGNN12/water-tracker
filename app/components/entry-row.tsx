import { Trash2 } from "lucide-react";
import {
	animate,
	motion,
	type PanInfo,
	useMotionValue,
	useTransform,
} from "motion/react";
import { useEffect } from "react";
import type { Entry } from "../data/db";

// Bu kadar sola kaydırılıp bırakılınca silme onayı açılır.
const THRESHOLD = 72;
const REVEAL = 64;
const snap = { type: "spring", bounce: 0.25, duration: 0.4 } as const;

export const formatTime = (ms: number) =>
	new Date(ms).toLocaleTimeString("tr-TR", {
		hour: "2-digit",
		minute: "2-digit",
	});

export function EntryRow({
	entry,
	pending,
	onRequestDelete,
}: {
	entry: Entry;
	pending: boolean;
	onRequestDelete: (entry: Entry) => void;
}) {
	const x = useMotionValue(0);
	const iconOpacity = useTransform(x, [-THRESHOLD, -16], [1, 0]);
	const iconScale = useTransform(x, [-THRESHOLD, -16], [1, 0.6]);
	// Durağanken kenarda kırmızı sızmasın.
	const backOpacity = useTransform(x, [-8, 0], [1, 0]);

	// Onay kapanınca (vazgeçildiyse) satır yerine döner.
	useEffect(() => {
		if (!pending) animate(x, 0, snap);
	}, [pending, x]);

	// Motion bırakışta kendi animasyonunu başlatır; bizimki bir kare sonra onu ezer.
	const onDragEnd = (_: unknown, info: PanInfo) => {
		const remove = info.offset.x < -THRESHOLD;
		requestAnimationFrame(() => animate(x, remove ? -REVEAL : 0, snap));
		if (remove) {
			navigator.vibrate?.(10);
			onRequestDelete(entry);
		}
	};

	return (
		<motion.li
			className="overflow-hidden"
			initial={false}
			exit={{ height: 0, opacity: 0 }}
			transition={{ duration: 0.25, ease: "easeOut" }}
		>
			<div className="pb-2">
				<div className="relative overflow-hidden rounded-shape-full">
					<motion.span
						aria-hidden
						className="absolute inset-0 rounded-shape-full bg-error"
						style={{ opacity: backOpacity }}
					/>
					<motion.span
						aria-hidden
						className="absolute inset-y-0 right-5 flex items-center text-on-error"
						style={{ opacity: iconOpacity, scale: iconScale }}
					>
						<Trash2 className="size-4" strokeWidth={2.4} />
					</motion.span>
					<motion.div
						className="relative flex h-touch-min items-center justify-between rounded-shape-full bg-surface-high px-5 text-sm"
						style={{ x, touchAction: "pan-y" }}
						drag="x"
						dragDirectionLock
						dragConstraints={{ left: -THRESHOLD * 1.6, right: 0 }}
						dragElastic={0.08}
						dragMomentum={false}
						onDragEnd={onDragEnd}
					>
						<span className="tabular-nums text-on-surface-variant">
							{formatTime(entry.createdAt)}
						</span>
						<span className="font-semibold tabular-nums text-on-surface">
							{entry.amount.toLocaleString("tr-TR")} ml
						</span>
					</motion.div>
				</div>
			</div>
		</motion.li>
	);
}
