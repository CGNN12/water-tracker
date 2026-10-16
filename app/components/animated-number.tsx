import { motion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

const format = (n: number) => Math.round(n).toLocaleString("tr-TR");

// İlk açılışta 0'dan sayar, sonra her değişimde yeni değere yaylanır.
export function AnimatedNumber({
	value,
	className,
}: {
	value: number;
	className?: string;
}) {
	const spring = useSpring(0, { stiffness: 90, damping: 20 });
	const text = useTransform(spring, format);

	useEffect(() => {
		spring.set(value);
	}, [spring, value]);

	return <motion.span className={className}>{text}</motion.span>;
}
