"use client";
import React from 'react'
import { useSample } from './context/useSample';

const page = () => {
  const {count, handleIncrement, handleDecrement} = useSample();
  return (
    <div>
      <h1>Contador: {count}</h1>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
    </div>
  )
}

export default page;

// import { useSample } from "./context/useSample";
// import { Buttons } from "./components/Buttons";

// export default function Page() {
//   const { count, increment, decrement } = useSample();

//   return (
//     <div>
//       <p>Count: {count}</p>
//       <Buttons onClick={increment}>+</Buttons>
//       <Buttons onClick={decrement}>-</Buttons>
//     </div>
//   );
// }
