'use client'
import React, { useEffect, useState } from 'react'

const page = () => {
  const [mensagem, setMensagem] = useState<boolean>(true);

  useEffect(() => {
    carregaDados();
  }, []);
  
  const carregaDados = async () => {
    try {
      const res = await fetch('/api/mensagem');
      const data = await res.json();
      setMensagem(data);
    } catch (error) {
      console.log('erro: ', error);
    }
  }

  const mudaCondicao = async () => {
    const res = await fetch('/api/mensagem', {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({ mensagem })
    })
    const data = await res.json();
    setMensagem(data);
  }

  return (
    <h1 onClick={mudaCondicao}>ISSO É {mensagem ? "VERDADEIRO" : "FALSO"}</h1>
  )
}

export default page;