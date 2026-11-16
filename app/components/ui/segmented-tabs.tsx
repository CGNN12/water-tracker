import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useId } from "react";
import { controlHeights, springs } from "../../motion";
import { PressLayer, usePress } from "./press";

export type SegmentedTabItem<T extends string> = {
	value: T;
	label: string;
	icon?: LucideIcon;
};

export type SegmentedTabsProps<T extends string> = {
	items: SegmentedTabItem<T>[];
	value: T;
	onChange: (value: T) => void;
	// Ekran okuyucu adı
	label: string;
	// Alt navigasyondaki gibi: seçili olmayan sekmede yalnızca ikon.
	iconOnlyInactive?: boolean;
	// Yüzen grup (alt navigasyon): yüzen kapsül zemini + gölge.
	floating?: boolean;
	submerged?: boolean;
	className?: string;
};

// Kayan göstergeli hap sekme grubu. Gösterge seçili sekmeye yayla kayar.
export function SegmentedTabs<T extends string>({
	items,
	value,
	onChange,
	label,
	iconOnlyInactive = false,
	floating = false,
	submerged = false,
	className = "",
}: SegmentedTabsProps<T>) {
	const indicatorId = useId();

	return (
		<div
			role="tablist"
			aria-label={label}
			className={`inline-flex items-center gap-1 rounded-shape-full p-1.5 transition-[background-color,box-shadow,outline-color] duration-300 ${
				submerged
					? "bg-water-container submerged-outline"
					: floating
						? "bg-surface-high shadow-elevation-2"
						: "bg-surface-high"
			} ${className}`}
		>
			{items.map((item) => (
				<Tab
					key={item.value}
					item={item}
					active={item.value === value}
					iconOnly={iconOnlyInactive}
					collapsed={iconOnlyInactive && item.value !== value && !!item.icon}
					submerged={submerged}
					indicatorId={indicatorId}
					onSelect={() => onChange(item.value)}
				/>
			))}
		</div>
	);
}

function Tab<T extends string>({
	item: { label, icon: Icon },
	active,
	iconOnly,
	collapsed,
	submerged,
	indicatorId,
	onSelect,
}: {
	item: SegmentedTabItem<T>;
	active: boolean;
	// Navigasyon modu: sekmeler eşit genişlemez, içerik kadar yer kaplar.
	iconOnly: boolean;
	collapsed: boolean;
	submerged: boolean;
	indicatorId: string;
	onSelect: () => void;
}) {
	// Sekmede şekil sabit hap kalır; basınca yalnızca durum katmanı.
	const { pressed, tapHandlers } = usePress({ height: controlHeights.md });

	const color = active
		? submerged
			? "text-primary"
			: "text-on-primary"
		: submerged
			? "text-on-water"
			: "text-on-surface-variant";

	return (
		<motion.button
			type="button"
			role="tab"
			aria-selected={active}
			aria-label={collapsed ? label : undefined}
			className={`relative flex h-12 min-w-touch-min items-center ${iconOnly ? "" : "flex-1"} justify-center rounded-shape-full px-4 text-sm font-medium transition-colors duration-300 ${color}`}
			onClick={onSelect}
			{...tapHandlers}
		>
			{active && (
				<motion.span
					layoutId={indicatorId}
					aria-hidden
					className={`absolute inset-0 rounded-shape-full transition-colors duration-300 ${
						submerged ? "bg-on-water" : "bg-primary"
					}`}
					transition={springs.spatialDefault}
				/>
			)}
			<span className="pointer-events-none absolute inset-0 overflow-hidden rounded-shape-full">
				<PressLayer pressed={pressed} />
			</span>
			<span className="relative flex items-center">
				{Icon && <Icon className="size-5 shrink-0" strokeWidth={2.2} />}
				<motion.span
					className="overflow-hidden whitespace-nowrap"
					initial={false}
					animate={{
						width: collapsed ? 0 : "auto",
						opacity: collapsed ? 0 : 1,
					}}
					transition={springs.spatialDefault}
				>
					<span className={`block ${Icon ? "pl-2" : ""}`}>{label}</span>
				</motion.span>
			</span>
		</motion.button>
	);
}
