'use client'
import React, { useState } from 'react';

interface Todos {
  id: null | string,
  name: string,
  isCompleted: boolean,
}

export default function page() {
  const [todos, setTodos] = useState<Todos[]>([]);
  const [tasks, setTasks] = useState<Todos>({
    id: null,
    name: '',
    isCompleted: false
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>):void => {
    e.preventDefault();
    setTodos([...todos, tasks]);
    setTasks({...tasks, name: ''});
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>):void => {
    setTasks({...tasks, id: crypto.randomUUID(), [e.target.name]: e.target.value});
  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input placeholder='nome...' className='p-1 border rounded-2xl' type="text" name='name' value={tasks.name} onChange={handleChange} />
        <button>add</button>
      </form>
      <ul>
        {todos.map(todo => <li key={todo.id}>{todo.name}</li>)}
      </ul>
    </div>
  )
}
