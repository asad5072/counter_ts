"use client";
import useCart from "@/features/products/useCart";

export default function Cart() {
	const { cartItems, handleIncrease, handleDecrease } = useCart();
	return (
		<>
			{cartItems.map((item) => (
				<div key={item.id} className="border p-4">
					<h2>{item.name}</h2>
					<p>Price: {item.price}</p>
					<p>Quantity: {item.quantity}</p>
					<div className="flex gap-2 mt-2">
						<button onClick={() => handleIncrease(item.id)}>+</button>
						<button onClick={() => handleDecrease(item.id)}>-</button>
					</div>
				</div>
			))}
		</>
	);
}
