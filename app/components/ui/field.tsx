import type { InputHTMLAttributes, ReactNode, Ref } from "react";

export type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
	ref?: Ref<HTMLInputElement>;
	// Sağdaki birim/ek (ör. "ml")
	suffix?: ReactNode;
	submerged?: boolean;
	// Dış hap için ek sınıflar; `className` input'a gider.
	containerClassName?: string;
};

// Hap form alanı. Kenarlık yok; zemin secondary-container.
export function Field({
	suffix,
	submerged = false,
	containerClassName = "",
	className = "",
	...props
}: FieldProps) {
	return (
		<label
			className={`flex min-h-touch-min items-center gap-2 rounded-shape-full px-6 transition-colors duration-300 ${
				submerged
					? "bg-water-container text-on-water submerged-outline"
					: "bg-secondary-container text-on-secondary-container"
			} ${containerClassName}`}
		>
			<input
				className={`min-w-0 flex-1 bg-transparent outline-none caret-primary ${
					submerged
						? "placeholder:text-on-water/60"
						: "placeholder:text-on-surface-variant/60"
				} ${className}`}
				{...props}
			/>
			{suffix != null && (
				<span
					className={`shrink-0 font-medium ${submerged ? "text-on-water" : "text-on-surface-variant"}`}
				>
					{suffix}
				</span>
			)}
		</label>
	);
}
