import { increment, decrement } from "./counterSlice";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

export const useCounter = () => {
  const dispatch = useAppDispatch();
  const counters = useAppSelector((state) => state.counters);

  const handleIncrement = (id: number) => {
    dispatch(increment(id));
  };
  
  const handleDecrement = (id: number) => {
    dispatch(decrement(id));
  };
  
  return {
    counters,
    handleIncrement,
    handleDecrement,
  };
};