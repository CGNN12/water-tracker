import { Droplet, Pencil, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useBlocker } from "react-router";
import { AmountSheet } from "../components/amount-sheet";
import { AnimatedNumber } from "../components/animated-number";
import { ConfirmSheet } from "../components/confirm-sheet";
import { SavePill } from "../components/save-pill";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { PressLayer, usePress } from "../components/ui/press";
import { setDailyGoal, setQuickAmounts } from "../data/actions";
import { MAX_QUICK_AMOUNTS, MIN_QUICK_AMOUNTS } from "../data/db";
import { useSettings } from "../data/hooks";
import { controlHeights } from "../motion";

const SAVED_MS = 1500;
const spring = { type: "spring", bounce: 0.3, duration: 0.45 } as const;

// Hedef ya da bir kapsül; amount null ise yeni kapsül.
type Editing = { kind: "goal" } | { kind: "amount"; amount: number | null };

const sorted = (list: number[]) => [...list].sort((a, b) => a - b);
const sameList = (a: number[], b: number[]) =>
	a.length === b.length && a.every((v, i) => v === b[i]);

export function meta() {
	return [{ title: "Ayarlar · Su" }];
}

export default function Ayarlar() {
	const settings = useSettings();
	// Kaydedilene kadar değişiklikler taslakta durur.
	const [draftGoal, setDraftGoal] = useState<number | null>(null);
	const [draftAmounts, setDraftAmounts] = useState<number[] | null>(null);
	const [editing, setEditing] = useState<Editing | null>(null);
	// Panel kapanırken de başlık ve değer görünsün diye ayrı tutulur.
	const [shown, setShown] = useState<Editing>({ kind: "goal" });
	const [justSaved, setJustSaved] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => () => clearTimeout(timer.current), []);

	const savedAmounts = settings ? sorted(settings.quickAmounts) : [];
	const goal = draftGoal ?? settings?.dailyGoal ?? 0;
	const amounts = draftAmounts ?? savedAmounts;
	const goalChanged = settings !== undefined && goal !== settings.dailyGoal;
	const amountsChanged = !sameList(amounts, savedAmounts);
	const dirty = goalChanged || amountsChanged;

	const blocker = useBlocker(
		({ currentLocation, nextLocation }) =>
			dirty && currentLocation.pathname !== nextLocation.pathname,
	);

	const open = (target: Editing) => {
		setShown(target);
		setEditing(target);
	};
	const close = useCallback(() => setEditing(null), []);

	const editAmounts = (next: number[]) => {
		setJustSaved(false);
		setDraftAmounts(sorted(next));
	};

	const confirm = (ml: number) => {
		setEditing(null);
		if (shown.kind === "goal") {
			setJustSaved(false);
			setDraftGoal(ml);
		} else {
			const old = shown.amount;
			editAmounts([...amounts.filter((a) => a !== old), ml]);
		}
	};

	const remove = () => {
		if (shown.kind !== "amount") return;
		setEditing(null);
		editAmounts(amounts.filter((a) => a !== shown.amount));
	};

	const validate = (ml: number) =>
		shown.kind === "amount" && ml !== shown.amount && amounts.includes(ml)
			? "Bu miktar zaten var"
			: null;

	const save = async () => {
		if (!dirty) return;
		navigator.vibrate?.(10);
		clearTimeout(timer.current);
		setJustSaved(true);
		timer.current = setTimeout(() => setJustSaved(false), SAVED_MS);
		if (goalChanged) await setDailyGoal(goal);
		if (amountsChanged) await setQuickAmounts(amounts);
	};

	const sheetTitle =
		shown.kind === "goal"
			? "Günlük hedef"
			: shown.amount === null
				? "Yeni kapsül"
				: "Kapsülü düzenle";

	return (
		<>
			{settings && (
				<div className="flex flex-col gap-4">
					<Card
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={spring}
					>
						<h2 className="text-base font-semibold text-on-surface">
							Günlük hedef
						</h2>
						<GoalButton goal={goal} onClick={() => open({ kind: "goal" })} />
						<p className="mt-3 px-1 text-xs text-on-surface-variant">
							Yeni hedef bugünden itibaren geçerli olur.
						</p>
					</Card>

					<Card
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ ...spring, delay: 0.05 }}
					>
						<div className="flex items-baseline justify-between">
							<h2 className="text-base font-semibold text-on-surface">
								Hızlı ekleme
							</h2>
							<span className="text-sm tabular-nums text-on-surface-variant">
								{amounts.length} / {MAX_QUICK_AMOUNTS}
							</span>
						</div>
						<div className="mt-4 flex flex-wrap gap-3">
							<AnimatePresence initial={false} mode="popLayout">
								{amounts.map((ml) => (
									<Button
										key={ml}
										variant="tonal"
										layout
										initial={{ opacity: 0, scale: 0.6 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.6 }}
										transition={spring}
										onClick={() => open({ kind: "amount", amount: ml })}
									>
										<Droplet
											className="size-4 text-primary"
											strokeWidth={2.4}
										/>
										{ml.toLocaleString("tr-TR")} ml
									</Button>
								))}
								{amounts.length < MAX_QUICK_AMOUNTS && (
									<Button
										key="add"
										variant="container"
										layout
										initial={{ opacity: 0, scale: 0.6 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.6 }}
										transition={spring}
										onClick={() => open({ kind: "amount", amount: null })}
									>
										<Plus className="size-4" strokeWidth={2.6} />
										Ekle
									</Button>
								)}
							</AnimatePresence>
						</div>
						<p className="mt-4 px-1 text-xs text-on-surface-variant">
							Kapsüller küçükten büyüğe sıralanır. Düzenlemek ya da silmek için
							dokun.
						</p>
					</Card>
				</div>
			)}
			<AmountSheet
				open={editing !== null}
				title={sheetTitle}
				initial={shown.kind === "goal" ? goal : shown.amount}
				validate={validate}
				onConfirm={confirm}
				onClose={close}
				onDelete={
					shown.kind === "amount" && shown.amount !== null ? remove : undefined
				}
				deleteDisabled={amounts.length <= MIN_QUICK_AMOUNTS}
			/>
			<SavePill
				state={justSaved ? "saved" : dirty ? "dirty" : "hidden"}
				onSave={save}
			/>
			<ConfirmSheet
				open={blocker.state === "blocked"}
				title="Değişiklikler kaydedilmedi"
				confirmLabel="Kaydetmeden çık"
				onConfirm={() => blocker.proceed?.()}
				onCancel={() => blocker.reset?.()}
			>
				<p className="mt-2 text-center text-sm text-on-surface-variant">
					Çıkarsan yaptığın değişiklikler kaybolur.
				</p>
			</ConfirmSheet>
		</>
	);
}

// Günlük hedef: büyük değerli tonal hap; basınca köşe değişir.
function GoalButton({ goal, onClick }: { goal: number; onClick: () => void }) {
	const height = controlHeights.value;
	const { pressed, radius, tapHandlers } = usePress({ height, large: true });

	return (
		<motion.button
			type="button"
			aria-label="Günlük hedefi düzenle"
			className="relative mt-4 flex w-full items-center justify-between overflow-hidden bg-secondary-container pr-5 pl-6 text-on-secondary-container"
			style={{ height, borderRadius: radius }}
			{...tapHandlers}
			onClick={onClick}
		>
			<PressLayer pressed={pressed} />
			<span className="relative text-lg font-medium text-on-surface-variant">
				<AnimatedNumber
					value={goal}
					className="text-3xl font-semibold tabular-nums text-on-surface"
				/>{" "}
				ml
			</span>
			<Pencil className="relative size-5 text-primary" strokeWidth={2.2} />
		</motion.button>
	);
}
