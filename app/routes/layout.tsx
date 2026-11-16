import { AnimatePresence, motion } from "motion/react";
import { useLocation, useOutlet } from "react-router";
import { BottomNav } from "../components/bottom-nav";
import { pageTransition } from "../motion";

export default function Layout() {
	const location = useLocation();
	const outlet = useOutlet();

	return (
		<div className="relative z-10 mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-[max(env(safe-area-inset-top),1.5rem)] pb-32">
			<AnimatePresence mode="wait" initial={false}>
				<motion.main
					key={location.pathname}
					className="flex flex-1 flex-col"
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -8 }}
					transition={pageTransition}
				>
					{outlet}
				</motion.main>
			</AnimatePresence>
			<BottomNav />
		</div>
	);
}
