"use client";

import React, { useState } from "react";
import { TodoContext, Todos } from "./sample3Context";

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todos[]>([]);
  const [tasks, setTasks] = useState<Todos>({
    id: null,
    name: "",
    isCompleted: false,
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();

    setTodos((prev) => [...prev, tasks]);
    setTasks({ ...tasks, name: "" });
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setTasks({...tasks,id: crypto.randomUUID(), [e.target.name]: e.target.value });
  }

  return (
    <TodoContext.Provider value={{todos, tasks, handleSubmit, handleChange, }}>
      {children}
    </TodoContext.Provider>
  );
}
