import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/features/counters/counterSlice";
import productReducer from "@/features/products/productSlice";
import cartReducer from "@/features/products/cartSlice";

export const store = configureStore({
	reducer: {
		counters: counterReducer,
		products: productReducer,
		cart: cartReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
