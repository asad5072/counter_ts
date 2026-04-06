interface ButtonProps {
	type?: "danger" | "primary" | "default";
	children: React.ReactNode;
	handler: () => void;
}

export const Button = ({
	type = "primary",
	children,
	handler,
}: ButtonProps) => {
	const style =
		type === "danger"
			? "bg-red-500 text-white px-3 py-2 rounded"
			: type === "primary"
				? "bg-blue-500 text-white px-3 py-2 rounded"
				: "bg-amber-500 text-black px-3 py-2 rounded";

	return (
		<button className={style} onClick={handler}>
			{children}
		</button>
	);
};
