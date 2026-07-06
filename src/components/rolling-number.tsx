import { useState } from "react";

import { AnimatePresence, motion } from "motion/react";

const variants = {
	initial: (direction: number) => ({
		y: direction >= 0 ? "100%" : "-100%",
		opacity: 0,
	}),
	animate: { y: 0, opacity: 1 },
	exit: (direction: number) => ({
		y: direction >= 0 ? "-100%" : "100%",
		opacity: 0,
	}),
};

function RollingNumber({ value }: { value: number }) {
	const [state, setState] = useState({ value, direction: 1 });

	if (value !== state.value) {
		setState({ value, direction: value > state.value ? 1 : -1 });
	}

	return (
		<span className="relative inline-block overflow-hidden align-bottom">
			<span className="invisible">{value}</span>
			<AnimatePresence initial={false} mode="popLayout" custom={state.direction}>
				<motion.span
					key={value}
					custom={state.direction}
					variants={variants}
					initial="initial"
					animate="animate"
					exit="exit"
					transition={{ type: "spring", stiffness: 400, damping: 30 }}
					className="absolute inset-0"
				>
					{value}
				</motion.span>
			</AnimatePresence>
		</span>
	);
}

export { RollingNumber };
