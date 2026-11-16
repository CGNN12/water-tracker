import {
	type MotionValue,
	motion,
	useAnimationFrame,
	useMotionValue,
	useSpring,
	useTransform,
} from "motion/react";
import {
	createContext,
	type ReactNode,
	type RefObject,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import { useToday } from "../data/hooks";
import { springs } from "../motion";

// Dalga döşemesi: WAVE genişliğinde bir dalga, ortalama çizgi CREST'in tam ortasında.
export const WAVE = 160;
export const CREST = 24;
const HALF = CREST / 2;
// Gövde katmanının döşemedeki başlangıcı: dalga çukurlarının (y=18) altında.
export const BODY = CREST - 4;

// Rol token'ları (theme.css). Dalga maskeyle boyandığı için CSS değişkeni
// doğrudan renk olarak verilebilir.
export const FRONT = "var(--color-water)";
export const BACK = "var(--color-water-back)";
// Arka dalga öndekinden biraz yukarıda durur.
export const BACK_RISE = 9;

// Son satır saydam: tekrarlanan döşemenin alt kenarı üst kenara sızıp çizgi
// bırakmasın. O satırı gövde katmanı kapatır.
export const crestImage = (color: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${WAVE}" height="${CREST}"><path d="M0 ${HALF} Q${WAVE / 4} 0 ${WAVE / 2} ${HALF} T${WAVE} ${HALF} V${CREST - 1} H0 Z" fill="${color}"/></svg>`,
	)}")`;

// Hedefe ulaşınca yüzey, güvenli alanın bu kadar altında durur: tepede
// ince bir dalga kalır.
const FULL_GAP = 24;
const SAFE_TOP = "env(safe-area-inset-top, 0px)";
// Seviye 0'da yüzeyin uzaklığı (güvenli alan hariç): iki dalga da gizli.
const EMPTY = CREST + BACK_RISE - HALF - FULL_GAP;

// Su yüzeyinin (ortalama çizgi) ekranın üstünden uzaklığı: 0'da iki dalga da
// ekranın altında gizli, 1'de dalga tepede görünür kalır. index.html
// derleme sırasında üretildiği için window yerine CSS birimleri.
export const surfaceAt = (level: number) =>
	`calc(${SAFE_TOP} + ${FULL_GAP}px + ${1 - level} * (100dvh + ${EMPTY}px - ${SAFE_TOP}))`;

// env(safe-area-inset-top) değerini px olarak ölçer.
function measureSafeTop() {
	const probe = document.createElement("div");
	probe.style.cssText = `position:fixed;visibility:hidden;padding-top:${SAFE_TOP}`;
	document.body.appendChild(probe);
	const value = Number.parseFloat(getComputedStyle(probe).paddingTop) || 0;
	probe.remove();
	return value;
}

interface Water {
	// Bugünkü toplam / hedef, en fazla 1; yüklenene kadar undefined.
	fraction: number | undefined;
	level: MotionValue<number>;
	surface: MotionValue<string>;
	front: MotionValue<number>;
	back: MotionValue<number>;
}

const WaterContext = createContext<Water | null>(null);

export function useWater() {
	const water = useContext(WaterContext);
	if (!water) throw new Error("WaterProvider eksik");
	return water;
}

export function WaterProvider({ children }: { children: ReactNode }) {
	const today = useToday();
	const fraction = today ? Math.min(today.total / today.goal, 1) : undefined;

	const level = useSpring(0, springs.waterLevel);
	const surface = useTransform(level, surfaceAt);
	const loaded = useRef(false);

	useEffect(() => {
		if (fraction === undefined) return;
		// İlk değer açılış animasyonunun altında: yaylanmadan yerine oturur.
		if (loaded.current) level.set(fraction);
		else level.jump(fraction);
		loaded.current = true;
	}, [level, fraction]);

	// Fazlar saatten türetilir: aynı dalgayı çizen her katman eş kayar.
	const front = useMotionValue(0);
	const back = useMotionValue(0);
	useAnimationFrame(() => {
		const now = performance.now();
		front.set(((now / 3000) * WAVE) % WAVE);
		back.set(WAVE - (((now / 4500) * WAVE) % WAVE));
	});

	return (
		<WaterContext.Provider value={{ fraction, level, surface, front, back }}>
			{children}
		</WaterContext.Provider>
	);
}

// Elemanın dikey ortası ön dalganın yüzeyinin altında mı.
export function useSubmerged(ref: RefObject<HTMLElement | null>) {
	const { level } = useWater();
	const [submerged, setSubmerged] = useState(false);

	useEffect(() => {
		let safeTop = measureSafeTop();
		// surfaceAt ile aynı formül, px cinsinden.
		const check = () => {
			const el = ref.current;
			if (!el) return;
			const rect = el.getBoundingClientRect();
			const surface =
				safeTop +
				FULL_GAP +
				(1 - level.get()) * (window.innerHeight + EMPTY - safeTop);
			setSubmerged(rect.top + rect.height / 2 > surface);
		};
		const onResize = () => {
			safeTop = measureSafeTop();
			check();
		};
		check();
		const unsubscribe = level.on("change", check);
		window.addEventListener("resize", onResize);
		return () => {
			unsubscribe();
			window.removeEventListener("resize", onResize);
		};
	}, [ref, level]);

	return submerged;
}

// Yüzeyi `surface`ta duran, dalgası `phase` kadar kaymış tek su katmanı.
export function WaveLayer({
	surface,
	phase,
	color,
	children,
}: {
	surface: MotionValue<string>;
	phase: MotionValue<number>;
	color: string;
	children?: ReactNode;
}) {
	const y = useTransform(surface, (s) => `calc(${s} - ${HALF}px)`);
	// Gövde aynı maskede ve döşemeyle bindiriyor: arada ek yeri kalmaz.
	const maskPosition = useTransform(phase, (p) => `${-p}px 0, 0 ${BODY}px`);

	return (
		<motion.div
			className="absolute inset-x-0 top-0"
			style={{
				y,
				height: `calc(100dvh + ${CREST * 2}px)`,
				backgroundColor: color,
				maskImage: `${crestImage("#000")}, linear-gradient(#000, #000)`,
				maskSize: `${WAVE}px ${CREST}px, 100% 100%`,
				maskRepeat: "repeat-x, no-repeat",
				maskPosition,
			}}
		>
			{children && (
				<div
					className="absolute inset-x-0 bottom-0 overflow-hidden"
					style={{ top: CREST }}
				>
					{children}
				</div>
			)}
		</motion.div>
	);
}

// Tüm sayfaların arkasındaki su; bugünkü seviyede durur.
export function WaterBackground() {
	const { surface, front, back } = useWater();
	const backSurface = useTransform(
		surface,
		(s) => `calc(${s} - ${BACK_RISE}px)`,
	);

	return (
		<div
			aria-hidden
			className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
		>
			<WaveLayer surface={backSurface} phase={back} color={BACK} />
			<WaveLayer surface={surface} phase={front} color={FRONT} />
		</div>
	);
}
