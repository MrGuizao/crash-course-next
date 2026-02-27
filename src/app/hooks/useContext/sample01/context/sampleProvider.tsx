import React, { useState } from 'react'
import { SampleContext } from './sampleContext';

export function SampleProvider ({children}: {children: React.ReactNode}) {
  const [count, setCount] = useState<number>(0);
  const handleIncrement = ():void => setCount(prev => prev + 1);
  const handleDecrement = ():void => setCount(prev => prev - 1);
  
  return (
    <SampleContext.Provider value={{ count, handleDecrement, handleIncrement }}>
      {children}
    </SampleContext.Provider>
  )
}

// import { useState } from "react";
// import { SampleContext } from "./sampleContext";

// export function SampleProvider({ children }: { children: React.ReactNode }) {
//   const [count, setCount] = useState(0);
//   function increment() {
//     setCount(prevCount => prevCount + 1);
//   }
//   function decrement() {
//     setCount(prevCount => prevCount - 1)
//   }

//   return (
//     <SampleContext.Provider value={{ count, increment, decrement }}>
//       {children}
//     </SampleContext.Provider>
//   );
// }