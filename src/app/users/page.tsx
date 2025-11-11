'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface User {
  id: number;
  name: string;
}

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      // .then(setUsers);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-8">Lista de Usuários</h1>

      <div className="flex flex-col gap-4 w-full max-w-md">
        {users.map(user => (
          <Link
            key={user.id}
            href={`/users/${user.id}`}
            className="p-4 border border-gray-300 rounded-lg text-blue-600 text-center bg-white hover:bg-blue-50 hover:shadow-md transition-all duration-200"
          >
            {user.name} (ID: {user.id})
          </Link>
        ))}
      </div>
    </div>
  );
}
























// 'use client';
// import React, { useEffect, useState } from 'react';
// import Link from 'next/link';

// interface User {
//   id: number;
//   name: string;
//   username: string;
//   email: string;
// }

// const UsersList = () => {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/users')
//       .then(res => res.json())
//       .then((data: User[]) => {
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch(error => {
//         console.error('Erro ao buscar usuários:', error);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return (
//       <div className='m-5 flex justify-center items-center flex-col'>
//         <h1 className='text-blue-900 font-bold text-3xl text-center'>Carregando dados...</h1>
//       </div>
//     );
//   }

//   return (
//     <div className='m-5 flex justify-center items-center flex-col'>
//       <h1 className='text-blue-500 font-bold text-3xl text-center mb-8'>Lista de Usuários</h1>
//       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
//         {users.map(user => (
//           <Link
//             key={user.id}
//             href={`/users/${user.id}`}
//             className='block p-4 border border-gray-300 rounded-lg hover:shadow-lg transition-shadow'
//           >
//             <h2 className='text-xl font-semibold text-gray-400'>{user.name}</h2>
//             <p className='text-gray-600'>@{user.username}</p>
//             <p className='text-blue-600 text-sm mt-2'>{user.email}</p>
//             <span className='inline-block mt-2 text-sm text-gray-500'>
//               ID: {user.id} →
//             </span>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default UsersList;