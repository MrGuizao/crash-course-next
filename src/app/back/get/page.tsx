'use client'
import React, { useEffect, useState } from 'react'

interface Lista {
  id: string;
  value: string;
}

const page = () => {
  const API = '/api/testes/get';
  const [lists, setLists] = useState<Lista[]>([]);
  const [valor, setValor] = useState('');

  useEffect(() => {
    loadList();
  }, []);

  const loadList = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setLists(data);
    } catch (error) {
      console.log(error);
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch(API, {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ valor }) // mantém seu padrão
    });

    const data = await res.json();
    setLists(data);
    setValor('');
  }

  const deleteList = async (id: string) => {
    const res = await fetch(API, {
      method: 'DELETE',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({ id })
    });

    const data = await res.json();
    setLists(data);
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={valor}
          onChange={(e) => setValor(e.target.value)} // corrigido: só atualiza state
        />
        <button type="submit">add</button>
      </form>

      <ul>
        {
          lists.map(list => (
            <li
              key={list.id}
              onClick={() => deleteList(list.id)}
              className='text-5xl'
            >
              {list.value} {/* aqui continua correto */}
            </li>
          ))
        }
      </ul>
    </section>
  )
}

export default page;







// 'use client'
// import React, { useEffect, useState } from 'react'

// interface Lista {
//   id: string;
//   value: string;
// }

// const page = () => {
//   const API = '/api/testes/get';
//   const [lists, setLists] = useState<Lista[]>([]);
//   const [valor, setValor] = useState('');

//   useEffect(() => {
//     loadList();
//   }, []);

//   //responsavel por fazer o GET dos dados no backend. não precisa de method por ser get
//   const loadList = async () => {
//     try {
//       const res = await fetch(API);
//       const data = await res.json();
//       setLists(data);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const res = await fetch(API, {
//       method: 'POST',
//       headers: {
//         'content-type': 'application/json'
//       },
//       body: JSON.stringify({ valor })
//     });
//     const data = await res.json();
//     setLists(data);
//     setValor('');
//   }

//   const newList = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     setValor(e.target.value);
//     const res = await fetch(API, {
//       method: 'POST',
//       headers: {
//         'content-type': 'application/json'
//       },
//       body: JSON.stringify(valor)
//     })
//     const data = await res.json();
//     setLists(data);
//   }

//   const deleteList = async (id: string) => {
//     const res = await fetch(API, {
//       method: 'DELETE',
//       headers: {
//         'content-type': 'application/json',
//       },
//       body: JSON.stringify({ id })
//     })
//     const data = await res.json();
//     setLists(data);
//   }

//   return (
//     <section>
//       <form onSubmit={handleSubmit}>
//         <input value={valor} onChange={(e) => setValor(e.target.value)} />
//         <button type="submit">add</button>
//       </form>
//       <ul>
//         {
//           lists.map(list => <li key={list.id}
//             onClick={() => deleteList(list.id)}
//             className='text-5xl'>
//             {list.value}
//           </li>)
//         }
//       </ul>
//     </section>
//   )
// }

// export default page















// 'use client'
// import React, { useEffect, useState } from 'react'

// interface Dados {
//   nome: string;
//   numero: number;
// }

// const page = () => {
//   const [nome, setNome] = useState<Dados>({
//     nome: '',
//     numero: 0,
//   });

//   useEffect(() => {
//     loadName();
//   }, [])

//   async function loadName() {
//     try {
//       const body = await fetch('/api/testes/get');
//       const data = await body.json();
//       setNome(data);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function handleNumero() {
//     const res = await fetch('/api/testes/get', {
//       method: 'PUT',
//       headers: {
//         'content-type': 'application/json'
//       },
//       body: JSON.stringify(nome)
//     })
//     const data = await res.json();
//     setNome(data);
//   }

//   return (
//     <div className='uppercase font-bold text-5xl'>
//       <h1>{nome.nome}</h1>
//       <h1 onClick={handleNumero}>{nome.numero}</h1>
//     </div>
//   )
// }

// export default page;