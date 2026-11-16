import { Check, Save } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { createPortal } from "react-dom";
import { controlHeights } from "../motion";
import { PressLayer, usePress } from "./ui/press";
import { useSubmerged } from "./water";

const spring = { type: "spring", bounce: 0.3, duration: 0.4 } as const;

// Navigasyonun hemen üstünde yüzer; kaydedince kısa süre "Kaydedildi" gösterir.
export function SavePill({
	state,
	onSave,
}: {
	state: "hidden" | "dirty" | "saved";
	onSave: () => void;
}) {
	const saved = state === "saved";
	// Kapsül yokken de ölçülebilsin diye her zaman duran kap ölçülür.
	const slot = useRef<HTMLDivElement>(null);
	const submerged = useSubmerged(slot);
	const height = controlHeights.md;
	const { pressed, radius, tapHandlers } = usePress({
		height,
		disabled: saved,
	});
	// "Kaydedildi" her zaman tertiary-container; "Kaydet" su altında beyaz.
	const tone = saved
		? "bg-tertiary-container text-on-tertiary-container"
		: submerged
			? "bg-on-water text-primary"
			: "bg-primary text-on-primary";

	return createPortal(
		<div
			ref={slot}
			className="pointer-events-none fixed inset-x-0 bottom-[calc(max(env(safe-area-inset-bottom),var(--space-5))+var(--spacing-touch-min)+var(--space-3)+var(--space-4))] z-40 flex h-touch-min justify-center px-5"
		>
			<AnimatePresence>
				{state !== "hidden" && (
					<motion.button
						key="save"
						type="button"
						layout
						disabled={saved}
						className={`pointer-events-auto relative flex items-center gap-2 overflow-hidden px-6 text-sm font-semibold shadow-elevation-2 transition-colors duration-300 ${tone}`}
						style={{ height, borderRadius: radius }}
						initial={{ opacity: 0, y: 16, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 10, scale: 0.9 }}
						transition={spring}
						{...tapHandlers}
						onClick={onSave}
					>
						<PressLayer pressed={pressed} />
						<AnimatePresence mode="popLayout" initial={false}>
							<motion.span
								key={state}
								layout="position"
								className="relative flex items-center gap-2 whitespace-nowrap"
								initial={{ y: 18, opacity: 0 }}
								animate={{ y: 0, opacity: 1 }}
								exit={{ y: -18, opacity: 0 }}
								transition={spring}
							>
								{saved ? (
									<Check className="size-4" strokeWidth={3} />
								) : (
									<Save className="size-4" strokeWidth={2.4} />
								)}
								{saved ? "Kaydedildi" : "Kaydet"}
							</motion.span>
						</AnimatePresence>
					</motion.button>
				)}
			</AnimatePresence>
		</div>,
		document.body,
	);
}
