"use client";

type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
};

export function Buttons({ onClick, children }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}



// ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - 
// import { useSample } from "../context/useSample";

// function IncrementButton() {
//   const { increment } = useSample();
//   return <button onClick={increment}>Increment</button>;
// }
// ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - ERRADO - 