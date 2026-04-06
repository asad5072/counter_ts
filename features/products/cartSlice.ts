import { createSlice } from "@reduxjs/toolkit";
import { Product } from "./productSlice";

export interface CartItem extends Product {
	quantity: number;
}
const initialState: CartItem[] = [];
const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart: (state, action) => {
			state.push({ ...action.payload, quantity: 1 });
		},
		increase: (state, action) => {
			const item = state.find((item) => item.id === action.payload);
			if (item) item.quantity += 1;
		},
		decrease: (state, action) => {
			const index = state.findIndex((item) => item.id === action.payload);
			if (index !== -1) {
				if (state[index].quantity > 1) {
					state[index].quantity -= 1;
				}
			}
		},
	},
});
export const { addToCart, increase, decrease } = cartSlice.actions;
export default cartSlice.reducer;
