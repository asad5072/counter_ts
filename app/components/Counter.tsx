"use client";
import { Button } from "./Button";
import { useCounter } from "@/features/counters/useCounter";

export default function Counter() {
	const { counters, handleIncrement, handleDecrement } = useCounter();
	return (
		<div className="flex flex-col gap-2">
			{counters.map((counter) => (
				<div key={counter.id} className="flex items-center gap-2 py-4">
					<Button type="danger" handler={() => handleDecrement(counter.id)}>
						-
					</Button>
					<span className="w-10 text-center">{counter.value}</span>
					<Button type="primary" handler={() => handleIncrement(counter.id)}>
						+
					</Button>
				</div>
			))}
		</div>
	);
}
