import { CalendarDays, Droplet, type LucideIcon, Settings } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { useSubmerged } from "./water";

const items: { to: string; label: string; icon: LucideIcon }[] = [
	{ to: "/", label: "Su Ekle", icon: Droplet },
	{ to: "/gecmis", label: "Geçmiş", icon: CalendarDays },
	{ to: "/ayarlar", label: "Ayarlar", icon: Settings },
];

// Bar genişliği sabit: bir sekme ne kadar daralırsa diğeri o kadar genişler.
// Bar ayrıca BAR genişliğine kilitli; arka arkaya dokunuşlarda da oynamaz.
const TAB = 52;
const ACTIVE_TAB = 116;
const GAP = 4;
const PADDING = 6;
const BAR =
	ACTIVE_TAB +
	TAB * (items.length - 1) +
	GAP * (items.length - 1) +
	PADDING * 2;

// Tween: hedefi aşmaz, bu yüzden kapsül ve sekmeler yaylanmaz.
const ease = { duration: 0.35, ease: [0.32, 0.72, 0, 1] } as const;

export function BottomNav() {
	const { pathname } = useLocation();
	const activeIndex = items.findIndex((item) => item.to === pathname);
	// Su menünün arkasındayken menü saydam ve beyaz çerçeveli, seçili sekme beyaz
	// kapsülde mavi; açık zeminde buzlu cam, seçili sekme mavi kapsülde beyaz.
	const bar = useRef<HTMLUListElement>(null);
	const submerged = useSubmerged(bar);

	return (
		<nav className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),1.25rem)] z-50 flex justify-center px-5">
			<motion.ul
				ref={bar}
				className={`relative flex items-center rounded-full transition-[background-color,box-shadow,outline-color] duration-300 ${
					submerged
						? "bg-transparent outline-[1.5px] outline-white/80 outline-solid -outline-offset-[1.5px]"
						: "glass shadow-overlay"
				}`}
				style={{ width: BAR, gap: GAP, padding: PADDING }}
				initial={{ y: 24, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={ease}
			>
				{activeIndex >= 0 && (
					<motion.span
						aria-hidden
						className={`absolute h-12 rounded-full transition-colors duration-300 ${
							submerged ? "bg-white" : "bg-accent"
						}`}
						style={{ width: ACTIVE_TAB, top: PADDING, left: PADDING }}
						initial={false}
						animate={{ x: activeIndex * (TAB + GAP) }}
						transition={ease}
					/>
				)}
				{items.map(({ to, label, icon: Icon }, index) => {
					const isActive = index === activeIndex;
					return (
						<motion.li
							key={to}
							className="relative"
							initial={false}
							animate={{ width: isActive ? ACTIVE_TAB : TAB }}
							transition={ease}
						>
							<NavLink
								to={to}
								end
								aria-label={label}
								className={`flex h-12 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${
									isActive
										? submerged
											? "text-accent"
											: "text-white"
										: submerged
											? "text-white"
											: "text-muted"
								}`}
							>
								<motion.span
									className="flex items-center"
									whileTap={{ scale: 0.9 }}
								>
									<Icon className="size-5 shrink-0" strokeWidth={2.2} />
									<motion.span
										className="overflow-hidden whitespace-nowrap text-sm font-medium"
										initial={false}
										animate={{
											width: isActive ? "auto" : 0,
											opacity: isActive ? 1 : 0,
										}}
										transition={ease}
									>
										<span className="block pl-2">{label}</span>
									</motion.span>
								</motion.span>
							</NavLink>
						</motion.li>
					);
				})}
			</motion.ul>
		</nav>
	);
}
