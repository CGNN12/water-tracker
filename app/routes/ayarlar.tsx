import { Droplet, Pencil, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useBlocker } from "react-router";
import { AmountSheet } from "../components/amount-sheet";
import { AnimatedNumber } from "../components/animated-number";
import { ConfirmSheet } from "../components/confirm-sheet";
import { PageHeader } from "../components/page-header";
import { SavePill } from "../components/save-pill";
import { setDailyGoal, setQuickAmounts } from "../data/actions";
import { MAX_QUICK_AMOUNTS, MIN_QUICK_AMOUNTS } from "../data/db";
import { useSettings } from "../data/hooks";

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
			<PageHeader title="Ayarlar" />
			{settings && (
				<div className="mt-6 flex flex-col gap-4">
					<motion.section
						className="rounded-[1.75rem] bg-surface p-5 shadow-surface"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={spring}
					>
						<h2 className="text-base font-semibold text-foreground">
							Günlük hedef
						</h2>
						<motion.button
							type="button"
							aria-label="Günlük hedefi düzenle"
							className="mt-4 flex h-16 w-full items-center justify-between rounded-full bg-surface-secondary pr-5 pl-6"
							whileTap={{ scale: 0.97 }}
							onClick={() => open({ kind: "goal" })}
						>
							<span className="text-lg font-medium text-muted">
								<AnimatedNumber
									value={goal}
									className="text-3xl font-semibold tabular-nums text-foreground"
								/>{" "}
								ml
							</span>
							<Pencil className="size-5 text-accent" strokeWidth={2.2} />
						</motion.button>
						<p className="mt-3 px-1 text-xs text-muted">
							Yeni hedef bugünden itibaren geçerli olur.
						</p>
					</motion.section>

					<motion.section
						className="rounded-[1.75rem] bg-surface p-5 shadow-surface"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ ...spring, delay: 0.05 }}
					>
						<div className="flex items-baseline justify-between">
							<h2 className="text-base font-semibold text-foreground">
								Hızlı ekleme
							</h2>
							<span className="text-sm tabular-nums text-muted">
								{amounts.length} / {MAX_QUICK_AMOUNTS}
							</span>
						</div>
						<div className="mt-4 flex flex-wrap gap-3">
							<AnimatePresence initial={false} mode="popLayout">
								{amounts.map((ml) => (
									<motion.button
										key={ml}
										type="button"
										layout
										className="flex h-12 items-center gap-2 rounded-full bg-surface-secondary px-5 text-base font-semibold text-foreground"
										initial={{ opacity: 0, scale: 0.6 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.6 }}
										transition={spring}
										whileTap={{ scale: 0.92 }}
										onClick={() => open({ kind: "amount", amount: ml })}
									>
										<Droplet className="size-4 text-accent" strokeWidth={2.4} />
										{ml.toLocaleString("tr-TR")} ml
									</motion.button>
								))}
								{amounts.length < MAX_QUICK_AMOUNTS && (
									<motion.button
										key="add"
										type="button"
										layout
										className="flex h-12 items-center gap-2 rounded-full border-2 border-dashed border-accent/40 px-5 text-base font-semibold text-accent"
										initial={{ opacity: 0, scale: 0.6 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.6 }}
										transition={spring}
										whileTap={{ scale: 0.92 }}
										onClick={() => open({ kind: "amount", amount: null })}
									>
										<Plus className="size-4" strokeWidth={2.6} />
										Ekle
									</motion.button>
								)}
							</AnimatePresence>
						</div>
						<p className="mt-4 px-1 text-xs text-muted">
							Kapsüller küçükten büyüğe sıralanır. Düzenlemek ya da silmek için
							dokun.
						</p>
					</motion.section>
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
				<p className="mt-2 text-center text-sm text-muted">
					Çıkarsan yaptığın değişiklikler kaybolur.
				</p>
			</ConfirmSheet>
		</>
	);
}
