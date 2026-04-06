import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Counter {
  id: number;
  value: number;
}

const initialState: Counter[] = [
  { id: 1, value: 0 },
  { id: 2, value: 0 },
];

const counterSlice = createSlice({
  name: "counters",
  initialState,
  reducers: {
    increment: (state, action: PayloadAction<number>) => {
      const counterIndex = state.findIndex((counter) => counter.id === action.payload);
      if (counterIndex !== -1) {
        state[counterIndex].value += 1;
      }
    },
    decrement: (state, action: PayloadAction<number>) => {
      const counterIndex = state.findIndex((counter) => counter.id === action.payload);
      if (counterIndex !== -1) {
        state[counterIndex].value -= 1;
      }
    },
  },
});

export default counterSlice.reducer;
export const { increment, decrement } = counterSlice.actions;


