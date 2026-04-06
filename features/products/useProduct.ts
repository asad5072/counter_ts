// "use client";
import { useAppSelector, useAppDispatch } from "@/app/store/hooks";
import { Product } from "./productSlice";
import { addToCart } from "./cartSlice";

export const useProduct = () => {
	const products = useAppSelector((state) => state.products);
	const cartItems = useAppSelector((state) => state.cart);
	const dispatch = useAppDispatch();

	const handleAddToCart = (product: Product) => {
		const exists = cartItems.some((item) => item.id === product.id);
		if (exists) {
			alert("Product already in the cart!");
			return;
		}
		dispatch(addToCart(product));
	};

	return { products, handleAddToCart };
};
