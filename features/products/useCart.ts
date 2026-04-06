import { useAppSelector, useAppDispatch } from "@/app/store/hooks";
import { increase, decrease } from "./cartSlice";

const useCart = () => {
	const cartItems = useAppSelector((state) => state.cart);
	const dispatch = useAppDispatch();

	const handleIncrease = (id: number) => dispatch(increase(id));
	const handleDecrease = (id: number) => dispatch(decrease(id));

	return { cartItems, handleIncrease, handleDecrease };
};
export default useCart;
