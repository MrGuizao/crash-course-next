"use client";
import { useReducer, ReactNode } from "react";
import { CounterContext } from "./counterContext";
import { counterReducer } from "./counterReducer";

type Props = {
  children: ReactNode;
};

export function CounterProvider({ children }: Props) {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  function increment() {
    dispatch({ type: "increment" });
  }

  function decrement() {
    dispatch({ type: "decrement" });
  }

  return (
    <CounterContext.Provider
      value={{ count: state.count, increment, decrement }}
    >
      {children}
    </CounterContext.Provider>
  );
}
