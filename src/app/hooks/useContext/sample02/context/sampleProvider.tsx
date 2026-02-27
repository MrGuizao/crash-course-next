import React, { useState } from 'react'
import { SampleContext } from './sampleContext';

export const SampleProvider = ({children}: {children:React.ReactNode}) => {
  const [contador, setContador] = useState(0);
  const mais = () => setContador(prev => prev + 1);
  const menos = () => setContador(prev => prev - 1);
  const vezes = () => setContador(prev => prev * 2);
  const divisao = () => setContador(prev => prev / 2);

  return <SampleContext.Provider value={{ contador, mais, menos, vezes, divisao }}>
        {children}
    </SampleContext.Provider>
}

export default SampleProvider;