import { createContext } from "react";

export interface Todos {
  id: null | string;
  name: string;
  isCompleted: boolean;
}

export type TodoContextType = {
  todos: Todos[];
  tasks: Todos;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const TodoContext = createContext<TodoContextType | null>(null);
