import { createContext } from "react"

export type SampleContextType = {
    contador: number;
    mais: () => void;
    menos: () => void;
    vezes: () => void;
    divisao: () => void;
}

export const SampleContext = createContext<SampleContextType | null>(null);