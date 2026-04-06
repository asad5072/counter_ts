import { createSlice } from "@reduxjs/toolkit";

export interface Product {
	id: number;
	name: string;
	price: number;
}
const initialState: Product[] = [
	{ id: 1, name: "Product 1", price: 10 },
	{ id: 2, name: "Product 2", price: 20 },
];

const productSlice = createSlice({
	name: "products",
	initialState,
	reducers: {},
});
export default productSlice.reducer;
