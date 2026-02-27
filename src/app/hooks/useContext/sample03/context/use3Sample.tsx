import { useContext } from "react";
import { TodoContext } from "./sample3Context";

export function useTodo() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodo deve ser usado dentro de TodoProvider");
  }
  return context;
}
