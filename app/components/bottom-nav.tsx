import { CalendarDays, Droplet, type LucideIcon, Settings } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { NavLink } from "react-router";

const items: { to: string; label: string; icon: LucideIcon }[] = [
	{ to: "/", label: "Su Ekle", icon: Droplet },
	{ to: "/gecmis", label: "Geçmiş", icon: CalendarDays },
	{ to: "/ayarlar", label: "Ayarlar", icon: Settings },
];

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

export function BottomNav() {
	return (
		<nav className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),1.25rem)] z-50 flex justify-center px-5">
			<motion.ul
				className="flex items-center gap-1 rounded-full bg-surface p-1.5 shadow-overlay"
				initial={{ y: 24, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={spring}
			>
				{items.map(({ to, label, icon: Icon }) => (
					<li key={to}>
						<NavLink to={to} end aria-label={label}>
							{({ isActive }) => (
								<motion.span
									layout
									transition={spring}
									whileTap={{ scale: 0.9 }}
									className={`relative flex h-12 items-center rounded-full px-4 transition-colors ${
										isActive ? "text-accent-foreground" : "text-muted"
									}`}
								>
									{isActive && (
										<motion.span
											layoutId="nav-pill"
											transition={spring}
											className="absolute inset-0 rounded-full bg-accent"
										/>
									)}
									<Icon className="relative size-5" strokeWidth={2.2} />
									<AnimatePresence initial={false}>
										{isActive && (
											<motion.span
												className="relative overflow-hidden whitespace-nowrap text-sm font-medium"
												initial={{ width: 0, opacity: 0 }}
												animate={{ width: "auto", opacity: 1 }}
												exit={{ width: 0, opacity: 0 }}
												transition={spring}
											>
												<span className="block pl-2">{label}</span>
											</motion.span>
										)}
									</AnimatePresence>
								</motion.span>
							)}
						</NavLink>
					</li>
				))}
			</motion.ul>
		</nav>
	);
}
