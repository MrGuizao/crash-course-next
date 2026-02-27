import { useContext } from "react";
import { SampleContext } from "./sampleContext";

export function useSample() {
  const context = useContext(SampleContext);
  if(!context){
    throw new Error(`seu cu`);
  }
  return context;
}

// import { useContext } from "react";
// import { SampleContext } from "./sampleContext";

// export function useSample() {
//   const context = useContext(SampleContext);
//   if (!context) {
//     throw new Error("useSample deve ser usado dentro de SampleProvider");
//   }
//   return context;
// }