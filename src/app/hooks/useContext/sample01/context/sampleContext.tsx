import { createContext } from "react";

export type SampleContextType = {
  count: number;
  handleIncrement: () => void;
  handleDecrement: () => void;
}

export const SampleContext = createContext<SampleContextType | null>(null);




// import { createContext } from "react";

// export type SampleContextType = {
//   count: number;
//   increment: () => void;
//   decrement: () => void;
// };

// export const SampleContext = createContext<SampleContextType | null>(null);
