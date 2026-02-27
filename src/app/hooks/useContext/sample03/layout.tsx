"use client";
import { TodoProvider } from "./context/sample3Provider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TodoProvider>{children}</TodoProvider>;
}
