"use client"
import React from 'react';
import { useSample } from './context/useSample';

const page = () => {
  const {contador, mais, menos, vezes} = useSample();

  return (
    <div>
      <h1>{contador}</h1>
        <button onClick={mais}>mais</button>
        <button onClick={menos}>menos</button>
        <button onClick={vezes}>vezes</button>
    </div>
  )
}


export default page;