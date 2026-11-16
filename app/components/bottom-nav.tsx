import { CalendarDays, Droplet, Settings } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import type { SegmentedTabItem } from "./ui/segmented-tabs";
import { SegmentedTabs } from "./ui/segmented-tabs";
import { useSubmerged } from "./water";

const items: SegmentedTabItem<string>[] = [
	{ value: "/", label: "Su Ekle", icon: Droplet },
	{ value: "/gecmis", label: "Geçmiş", icon: CalendarDays },
	{ value: "/ayarlar", label: "Ayarlar", icon: Settings },
];

// Tween: hedefi aşmaz, bu yüzden kapsül yaylanmaz.
const ease = { duration: 0.35, ease: [0.32, 0.72, 0, 1] } as const;

export function BottomNav() {
	const { pathname } = useLocation();
	const navigate = useNavigate();
	// Su menünün arkasındayken menü saydam ve beyaz çerçeveli, seçili sekme beyaz.
	const bar = useRef<HTMLDivElement>(null);
	const submerged = useSubmerged(bar);

	return (
		<nav className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),var(--space-5))] z-50 flex justify-center px-5">
			<motion.div
				ref={bar}
				initial={{ y: 24, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={ease}
			>
				<SegmentedTabs
					items={items}
					value={pathname}
					onChange={(to) => navigate(to)}
					label="Sayfalar"
					iconOnlyInactive
					floating
					submerged={submerged}
				/>
			</motion.div>
		</nav>
	);
}
