'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
   id: number;
   name: string;
   username: string;
   email: string;
   phone: string;
   website: string;
   address: {
      street: string;
      city: string;
   };
   company: {
      name: string;
   };
}

interface UserDetailsProps {
   userId: string;
}

const UserDetails = ({ userId }: UserDetailsProps) => {
   const [user, setUser] = useState<User | null>(null);
   const [loading, setLoading] = useState<boolean>(true);
   const router = useRouter();

   useEffect(() => {
      if (!userId) return;

      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
         .then(res => {
            if (!res.ok) throw new Error('Usuário não encontrado');
            return res.json();
         })
         .then((data: User) => {
            setUser(data);
            setLoading(false);
         })
         .catch(error => {
            console.error('Erro ao buscar usuário:', error);
            setLoading(false);
         });
   }, [userId]);

   if (loading) {
      return (
         <div className='m-5 flex justify-center items-center flex-col'>
            <h1 className='text-blue-900 font-bold text-3xl text-center'>Carregando usuário...</h1>
         </div>
      );
   }

   if (!user) {
      return (
         <div className='m-5 flex justify-center items-center flex-col'>
            <h1 className='text-red-600 font-bold text-3xl text-center'>Usuário não encontrado</h1>
            <button
               onClick={() => router.push('/users')}
               className='mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700'
            >
               Voltar para lista
            </button>
         </div>
      );
   }

   return (
      <div className='m-5 max-w-2xl mx-auto'>
         <button
            onClick={() => router.push('/users')}
            className='mb-6 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700'
         >
            ← Voltar para lista
         </button>

         <div className='bg-white shadow-lg rounded-lg p-6 border border-gray-200'>
            <h1 className='text-3xl font-bold text-gray-900 mb-2'>{user.name}</h1>
            <p className='text-gray-600 mb-6'>@{user.username}</p>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
               <div className='space-y-3'>
                  <h2 className='text-xl font-semibold text-gray-800 mb-3'>Informações Pessoais</h2>

                  <div>
                     <label className='block text-sm font-medium text-gray-500'>Email</label>
                     <p className='text-blue-600 font-medium'>{user.email}</p>
                  </div>

                  <div>
                     <label className='block text-sm font-medium text-gray-500'>Telefone</label>
                     <p className='text-gray-800'>{user.phone}</p>
                  </div>

                  <div>
                     <label className='block text-sm font-medium text-gray-500'>Website</label>
                     <p className='text-blue-600'>{user.website}</p>
                  </div>
               </div>

               <div className='space-y-3'>
                  <h2 className='text-xl font-semibold text-gray-800 mb-3'>Localização & Empresa</h2>

                  <div>
                     <label className='block text-sm font-medium text-gray-500'>Endereço</label>
                     <p className='text-gray-800'>{user.address.street}, {user.address.city}</p>
                  </div>

                  <div>
                     <label className='block text-sm font-medium text-gray-500'>Empresa</label>
                     <p className='text-gray-800'>{user.company.name}</p>
                  </div>

                  <div>
                     <label className='block text-sm font-medium text-gray-500'>ID do Usuário</label>
                     <p className='text-gray-800 font-mono'>{user.id}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default UserDetails;pega o numero e a data de aniversario dela amanha e adiciona no grupo do whats