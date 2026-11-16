// Geçici önizleme sayfası (M3 geçişi). Navigasyonda yok; Faz 4'te kalkar.
import {
	CalendarDays,
	Droplet,
	GlassWater,
	Plus,
	Settings,
	Trash2,
	Undo2,
} from "lucide-react";
import { motion } from "motion/react";
import {
	type FormEvent,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Field } from "../components/ui/field";
import { IconButton } from "../components/ui/icon-button";
import { SegmentedTabs } from "../components/ui/segmented-tabs";
import { Sheet } from "../components/ui/sheet";
import {
	applyFloatSurface,
	type FloatSurface,
	readFloatSurface,
} from "../float-surface";
import {
	pillRadius,
	press,
	type shapes,
	springs,
	statePressedOpacity,
} from "../motion";

const colors: [bg: string, fg: string, name: string][] = [
	["bg-primary", "text-on-primary", "primary"],
	["bg-primary-container", "text-on-primary-container", "primary-container"],
	[
		"bg-secondary-container",
		"text-on-secondary-container",
		"secondary-container",
	],
	["bg-tertiary-container", "text-on-tertiary-container", "tertiary-container"],
	["bg-background", "text-on-surface", "surface"],
	["bg-surface-container", "text-on-surface", "surface-container"],
	["bg-surface-high", "text-on-surface", "surface-high"],
	["bg-on-surface", "text-background", "on-surface"],
	["bg-on-surface-variant", "text-background", "on-surface-variant"],
	["bg-error", "text-on-error", "error"],
	["bg-error-container", "text-on-error-container", "error-container"],
	["bg-water", "text-on-water", "water"],
	["bg-water-back", "text-on-surface", "water-back"],
];

const shapeClasses: [string, keyof typeof shapes][] = [
	["rounded-shape-xs", "xs"],
	["rounded-shape-sm", "sm"],
	["rounded-shape-md", "md"],
	["rounded-shape-lg", "lg"],
	["rounded-shape-xl", "xl"],
	["rounded-shape-full", "full"],
];

export default function Onizleme() {
	return (
		<div className="relative z-10 min-h-dvh bg-background text-on-surface">
			<div className="mx-auto flex max-w-md flex-col gap-8 px-5 pt-[max(env(safe-area-inset-top),1.5rem)] pb-16">
				<h1 className="text-2xl font-bold">Önizleme</h1>

				<FloatSurfacePicker />

				<Components />

				<Section title="Renk rolleri">
					<div className="grid grid-cols-2 gap-2">
						{colors.map(([bg, fg, name]) => (
							<div
								key={name}
								className={`${bg} ${fg} flex h-16 items-end rounded-shape-lg p-3 text-xs font-semibold`}
							>
								{name}
							</div>
						))}
					</div>
				</Section>

				<Section title="Şekil ölçeği">
					<div className="grid grid-cols-3 gap-3">
						{shapeClasses.map(([cls, key]) => (
							<div key={key} className="flex flex-col items-center gap-1">
								<div className={`${cls} size-20 bg-primary-container`} />
								<span className="text-xs text-on-surface-variant">
									shape-{key}
								</span>
							</div>
						))}
					</div>
					<div className="mt-4 rounded-shape-xl bg-surface-container p-card-padding">
						<p className="mb-2 text-xs text-on-surface-variant">
							Kart: shape-xl + card-padding → card-inner-shape
						</p>
						<div className="rounded-card-inner-shape bg-surface-high p-4 text-sm">
							İç öğe
						</div>
					</div>
				</Section>

				<Section title="Gölge">
					<div className="grid grid-cols-2 gap-4">
						<div className="flex h-20 items-center justify-center rounded-shape-full bg-surface-container text-sm shadow-elevation-2">
							elevation-2
						</div>
						<div className="flex h-20 items-center justify-center rounded-shape-xl bg-surface-container text-sm shadow-elevation-3">
							elevation-3
						</div>
					</div>
				</Section>

				<Section title="Yaylar">
					<div className="flex flex-col gap-3">
						<SpatialDemo name="spatial-fast" transition={springs.spatialFast} />
						<SpatialDemo
							name="spatial-default"
							transition={springs.spatialDefault}
						/>
						<SpatialDemo name="spatial-slow" transition={springs.spatialSlow} />
						<EffectsDemo name="effects-fast" transition={springs.effectsFast} />
						<EffectsDemo
							name="effects-default"
							transition={springs.effectsDefault}
						/>
						<EffectsDemo name="effects-slow" transition={springs.effectsSlow} />
					</div>
				</Section>

				<Section title="Basma tepkisi">
					<div className="flex flex-wrap items-center gap-3">
						<PressButton height={48} className="bg-primary text-on-primary">
							<Plus className="size-4" strokeWidth={2.5} />
							Kaydet
						</PressButton>
						<PressButton
							height={56}
							large
							className="bg-primary-container text-on-primary-container"
						>
							<GlassWater className="size-4" />
							330 ml
						</PressButton>
					</div>
				</Section>

				<Section title="Su üstü / su altı">
					<div className="grid grid-cols-2 gap-3">
						<div className="flex flex-col items-center gap-3 rounded-shape-xl bg-background p-4 outline outline-surface-high">
							<span className="text-xs text-on-surface-variant">Su üstü</span>
							<div className="glass flex h-12 items-center gap-2 rounded-shape-full px-4 text-sm font-semibold text-on-surface shadow-elevation-2">
								<Droplet className="size-4 text-primary" />
								200 ml
							</div>
							<div className="flex h-12 items-center rounded-shape-full bg-primary px-5 text-sm font-semibold text-on-primary shadow-elevation-2">
								Kaydet
							</div>
						</div>
						<div className="flex flex-col items-center gap-3 rounded-shape-xl bg-water p-4">
							<span className="text-xs text-on-water">Su altı</span>
							<div className="flex h-12 items-center gap-2 rounded-shape-full bg-water-container px-4 text-sm font-semibold text-on-water outline-[1.5px] outline-water-outline outline-solid -outline-offset-[1.5px]">
								<Droplet className="size-4" />
								200 ml
							</div>
							<div className="flex h-12 items-center rounded-shape-full bg-white px-5 text-sm font-semibold text-primary">
								Kaydet
							</div>
						</div>
					</div>
				</Section>
			</div>
		</div>
	);
}

// Geçici: yüzen kapsül zemini denemesi. Seçim uygulamadaki alt navigasyon,
// geri al ve güncelleme kapsülüne de uygulanır (cihazda saklanır).
function FloatSurfacePicker() {
	const [value, setValue] = useState<FloatSurface>("glass");
	useEffect(() => setValue(readFloatSurface()), []);

	return (
		<Section title="Yüzen kapsül zemini (deneme)">
			<div className="flex flex-col items-center gap-4">
				<SegmentedTabs
					label="Yüzen kapsül zemini"
					items={[
						{ value: "glass", label: "Buzlu cam" },
						{ value: "tonal", label: "Opak tonal" },
					]}
					value={value}
					onChange={(next) => {
						setValue(next);
						applyFloatSurface(next);
					}}
					className="w-full"
				/>
				<div className="flex w-full justify-center rounded-shape-xl bg-[linear-gradient(var(--background),var(--color-water-back))] p-6">
					<div className="float-surface flex items-center gap-1 rounded-shape-full py-1 pr-1 pl-5 text-sm font-medium text-on-surface shadow-elevation-2">
						<span className="pr-2">+200 ml eklendi</span>
						<Button>
							<Undo2 className="size-4" strokeWidth={2.4} />
							Geri al
						</Button>
					</div>
				</div>
				<Link to="/" className="text-sm font-semibold text-primary">
					Uygulamada dene
				</Link>
			</div>
		</Section>
	);
}

function Section({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section>
			<h2 className="mb-3 text-sm font-semibold text-on-surface-variant">
				{title}
			</h2>
			{children}
		</section>
	);
}

type Spring = (typeof springs)[keyof typeof springs];

function SpringRow({
	name,
	transition,
	onPlay,
	children,
}: {
	name: string;
	transition: Spring;
	onPlay: () => void;
	children: ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={onPlay}
			className="flex min-h-touch-min flex-col gap-2 rounded-shape-lg bg-surface-container p-3 text-left"
		>
			<span className="flex w-full justify-between text-xs">
				<span className="font-semibold">{name}</span>
				<span className="text-on-surface-variant">
					k {transition.stiffness} · d {transition.damping.toFixed(1)}
				</span>
			</span>
			{children}
		</button>
	);
}

function SpatialDemo({
	name,
	transition,
}: {
	name: string;
	transition: Spring;
}) {
	const track = useRef<HTMLDivElement>(null);
	const [on, setOn] = useState(false);
	const [distance, setDistance] = useState(0);

	return (
		<SpringRow
			name={name}
			transition={transition}
			onPlay={() => {
				setDistance((track.current?.clientWidth ?? 0) - 24);
				setOn((v) => !v);
			}}
		>
			<div
				ref={track}
				className="h-6 w-full rounded-shape-full bg-surface-high"
			>
				<motion.div
					className="size-6 rounded-shape-full bg-primary"
					animate={{ x: on ? distance : 0 }}
					transition={transition}
				/>
			</div>
		</SpringRow>
	);
}

function EffectsDemo({
	name,
	transition,
}: {
	name: string;
	transition: Spring;
}) {
	const [on, setOn] = useState(false);

	return (
		<SpringRow
			name={name}
			transition={transition}
			onPlay={() => setOn((v) => !v)}
		>
			<motion.div
				className="h-6 w-full rounded-shape-full bg-primary"
				animate={{ opacity: on ? 0.15 : 1 }}
				transition={transition}
			/>
		</SpringRow>
	);
}

function PressButton({
	height,
	large,
	className,
	children,
}: {
	height: number;
	large?: boolean;
	className: string;
	children: ReactNode;
}) {
	const [pressed, setPressed] = useState(false);

	return (
		<motion.button
			type="button"
			className={`relative flex items-center gap-2 overflow-hidden px-6 text-sm font-semibold ${className}`}
			style={{ height }}
			initial={false}
			animate={{
				borderRadius: pressed
					? large
						? press.radiusLarge
						: press.radius
					: pillRadius(height),
			}}
			transition={press.transition}
			onTapStart={() => setPressed(true)}
			onTap={() => setPressed(false)}
			onTapCancel={() => setPressed(false)}
		>
			<motion.span
				className="pointer-events-none absolute inset-0 bg-current"
				initial={false}
				animate={{ opacity: pressed ? statePressedOpacity : 0 }}
				transition={springs.effectsFast}
			/>
			{children}
		</motion.button>
	);
}

type Surface = "dry" | "wet";

function Components() {
	const [surface, setSurface] = useState<Surface>("dry");
	const [tab, setTab] = useState<"gun" | "hafta" | "ay">("gun");
	const [nav, setNav] = useState<"ekle" | "gecmis" | "ayarlar">("ekle");
	const [amountOpen, setAmountOpen] = useState(false);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [amount, setAmount] = useState("");
	const submerged = surface === "wet";

	const submit = (e: FormEvent) => {
		e.preventDefault();
		setAmountOpen(false);
	};

	return (
		<>
			<Section title="Bileşenler — zemin">
				<SegmentedTabs
					label="Zemin"
					items={[
						{ value: "dry", label: "Su üstü" },
						{ value: "wet", label: "Su altı" },
					]}
					value={surface}
					onChange={setSurface}
					className="w-full"
				/>
			</Section>

			<div
				className={`flex flex-col gap-8 rounded-shape-xl p-card-padding transition-colors duration-300 ${
					submerged ? "bg-water" : "bg-surface-container"
				}`}
			>
				<Section title="Button">
					<div className="flex flex-wrap gap-3">
						<Button submerged={submerged}>Kaydet</Button>
						<Button variant="tonal" submerged={submerged}>
							Vazgeç
						</Button>
						<Button variant="danger" submerged={submerged}>
							<Trash2 className="size-4" strokeWidth={2.4} />
							Sil
						</Button>
						<Button disabled submerged={submerged}>
							Pasif
						</Button>
					</div>
					<div className="mt-3 flex flex-wrap gap-3">
						<Button variant="container" size="lg" submerged={submerged}>
							<Droplet className="size-4" strokeWidth={2.4} />
							330 ml
						</Button>
						<Button size="lg" submerged={submerged}>
							<Plus className="size-4" strokeWidth={2.6} />
							Özel
						</Button>
					</div>
				</Section>

				<Section title="IconButton">
					<div className="flex gap-2">
						<IconButton icon={Undo2} label="Geri al" submerged={submerged} />
						<IconButton
							icon={Trash2}
							label="Sil"
							variant="tonal"
							submerged={submerged}
						/>
						<IconButton
							icon={Plus}
							label="Ekle"
							variant="filled"
							submerged={submerged}
						/>
					</div>
				</Section>

				<Section title="Field">
					<Field
						inputMode="numeric"
						placeholder="0"
						aria-label="Miktar (ml)"
						suffix="ml"
						value={amount}
						onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
						submerged={submerged}
					/>
				</Section>

				<Section title="SegmentedTabs">
					<div className="flex flex-col items-center gap-3">
						<SegmentedTabs
							label="Aralık"
							items={[
								{ value: "gun", label: "Gün" },
								{ value: "hafta", label: "Hafta" },
								{ value: "ay", label: "Ay" },
							]}
							value={tab}
							onChange={setTab}
							submerged={submerged}
							className="w-full"
						/>
						<SegmentedTabs
							label="Navigasyon"
							iconOnlyInactive
							items={[
								{ value: "ekle", label: "Su Ekle", icon: Droplet },
								{ value: "gecmis", label: "Geçmiş", icon: CalendarDays },
								{ value: "ayarlar", label: "Ayarlar", icon: Settings },
							]}
							value={nav}
							onChange={setNav}
							submerged={submerged}
							className={submerged ? "" : "shadow-elevation-2"}
						/>
					</div>
				</Section>
			</div>

			<Section title="Card">
				<Card>
					<p className="font-semibold">Bugün</p>
					<p className="mt-1 text-sm text-on-surface-variant">
						1.250 / 2.000 ml
					</p>
					<div className="mt-3 rounded-card-inner-shape bg-surface-high p-4 text-sm">
						İç öğe — card-inner-shape
					</div>
				</Card>
			</Section>

			<Section title="Sheet">
				<div className="flex flex-wrap gap-3">
					<Button variant="tonal" onClick={() => setAmountOpen(true)}>
						Özel miktar
					</Button>
					<Button variant="danger" onClick={() => setConfirmOpen(true)}>
						Silme onayı
					</Button>
				</div>
			</Section>

			<Sheet
				open={amountOpen}
				onClose={() => setAmountOpen(false)}
				title="Özel miktar"
				onSubmit={submit}
			>
				<Field
					inputMode="numeric"
					placeholder="0"
					aria-label="Miktar (ml)"
					suffix="ml"
					value={amount}
					onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
					containerClassName="mt-5"
				/>
				<div className="mt-5 flex gap-3">
					<Button
						variant="tonal"
						className="flex-1"
						onClick={() => setAmountOpen(false)}
					>
						Vazgeç
					</Button>
					<Button type="submit" className="flex-1" disabled={!amount}>
						Ekle
					</Button>
				</div>
			</Sheet>

			<Sheet
				open={confirmOpen}
				onClose={() => setConfirmOpen(false)}
				title="Kayıt silinsin mi?"
				role="alertdialog"
			>
				<div className="mt-6 flex gap-3">
					<Button
						variant="tonal"
						className="flex-1"
						onClick={() => setConfirmOpen(false)}
					>
						Vazgeç
					</Button>
					<Button
						variant="danger"
						className="flex-1"
						onClick={() => setConfirmOpen(false)}
					>
						Sil
					</Button>
				</div>
			</Sheet>
		</>
	);
}
