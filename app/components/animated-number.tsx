import { motion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { springs } from "../motion";

const format = (n: number) => Math.round(n).toLocaleString("tr-TR");

// İlk açılışta 0'dan sayar, sonra her değişimde yeni değere yaylanır.
export function AnimatedNumber({
	value,
	className,
}: {
	value: number;
	className?: string;
}) {
	const spring = useSpring(0, springs.counter);
	const text = useTransform(spring, format);

	useEffect(() => {
		spring.set(value);
	}, [spring, value]);

	return <motion.span className={className}>{text}</motion.span>;
}
