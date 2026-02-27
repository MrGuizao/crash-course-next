"use client";
import { CounterProvider } from "./context/counterProvider";
import { useCounter } from "./context/useCounter";

function Counter() {
  const { count, increment, decrement } = useCounter();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

export default function Page() {
  return (
    <CounterProvider>
      <Counter />
    </CounterProvider>
  );
}

// 🧠 visão mental final (importante)
// useReducer controla COMO o estado muda
// Context define QUEM pode acessar
// Provider cria e distribui o estado
// Hook (useCounter) é a porta de entrada segura
// Page só consome, não sabe de lógica
