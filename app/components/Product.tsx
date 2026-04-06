"use client";
import { useProduct } from "@/features/products/useProduct";

export default function Product() {
	const { products, handleAddToCart } = useProduct();

	return (
		<div className="grid grid-cols-3 gap-4">
			{products.map((product) => (
				<div key={product.id} className="border p-4">
					<h2>{product.name}</h2>
					<p>Price: ${product.price}</p>
					<button onClick={() => handleAddToCart(product)}>Add to Cart</button>
				</div>
			))}
		</div>
	);
}
