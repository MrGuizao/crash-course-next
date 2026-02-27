'use client'
import React, { useState } from 'react'

interface Todo {
   id: string | null,
   name: string,
   isCompleted: boolean
}

export default function page() {
   const [todos, setTodos] = useState<Todo[]>([]);
   const [tasks, setTasks] = useState<Todo>({
      id: null,
      name: '',
      isCompleted: false,
   });

   const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
      e.preventDefault();
      setTodos([...todos, tasks]);
      setTasks({ ...tasks, name: '' });
   }
   const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
      setTasks({ ...tasks, id: crypto.randomUUID(), [e.target.name]: e.target.value });
   }
   const handleTodos = (id: string | null): void => {
      setTodos(todos.map(todo => todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo))
   }

   return (
      <section className='m-5 flex justify-center items-center flex-col'>
         <h1 className='text-blue-900 font-bold text-3xl text-center'>Todo App</h1>
         <form onSubmit={handleSubmit} className='m-2'>
            <input
               type="text"
               name='name'
               value={tasks.name}
               onChange={handleChange}
               placeholder='New Todo...'
               className='outline p-1 rounded-xs'
               required
            />
            <button >Add</button>
         </form>
         <ul>
            {
               todos.map(todo => <li className='bg-gray-800 px-3 py-1 rounded-sm my-1 cursor-pointer'
                  key={todo.id}
                  onClick={() => handleTodos(todo.id)}
                  style={{
                     textDecoration: todo.isCompleted ? 'line-through' : 'none',
                     color: todo.isCompleted ? 'green' : 'red'
                  }}
               >
                  {todo.name}
               </li>)
            }
         </ul>
      </section>
   )
}
