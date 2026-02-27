import { useContext } from "react";
import { SampleContext } from "./sampleContext";

export const useSample = () => {
    const context = useContext(SampleContext);
    if(!context){
        throw new Error(`testes 2`);
    }
    return context;
}