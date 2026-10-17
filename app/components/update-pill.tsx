import { useRegisterSW } from "virtual:pwa-register/react";
import { RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

// Yeni sürüm hazır olunca ekranın üstünde yüzer; yenileyene kadar kalır.
export function UpdatePill() {
	const {
		needRefresh: [needRefresh],
		updateServiceWorker,
	} = useRegisterSW();

	return (
		<div className="pointer-events-none fixed inset-x-0 top-[max(env(safe-area-inset-top),1rem)] z-50 flex justify-center px-5">
			<AnimatePresence>
				{needRefresh && (
					<motion.div
						className="pointer-events-auto flex items-center gap-1 rounded-full bg-surface py-2 pr-2 pl-5 text-sm font-medium text-foreground shadow-overlay"
						initial={{ opacity: 0, y: -16, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -10, scale: 0.9 }}
						transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
					>
						<span className="pr-2">Yeni sürüm hazır</span>
						<motion.button
							type="button"
							className="flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 font-semibold text-accent-foreground"
							whileTap={{ scale: 0.92 }}
							onClick={() => updateServiceWorker(true)}
						>
							<RefreshCw className="size-4" strokeWidth={2.4} />
							Yenile
						</motion.button>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
