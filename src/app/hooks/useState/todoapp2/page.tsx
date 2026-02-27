'use client'
import React, { useState } from 'react'

interface Todos {
    id: null | string,
    name: string,
    isCompleted: boolean,
}

const page = () => {
    const [todos, setTodos] = useState<Todos[]>([]);
    const [tasks, setTasks] = useState<Todos>({
        id: null,
        name: '',
        isCompleted: false,
    });

    function handleSubmit (e: React.FormEvent<HTMLFormElement>): void {
        e.preventDefault();
        setTodos([...todos, tasks]);
        setTasks({...tasks, name: ''});
    }
    function handleChange (e: React.ChangeEvent<HTMLInputElement>):void {
        setTasks({...tasks, id: crypto.randomUUID(), [e.target.name]: e.target.value });
    }

  return (
    <>
    <form onSubmit={handleSubmit}>
        <input type="text" name='name' value={tasks.name} onChange={handleChange} placeholder='New to do...' required />
        <button>add</button>
    </form>
    <ul>
        {
            todos.map(todo => <li key={todo.id}>{todo.name}</li>)
        }
    </ul>
    </>
  )
}

export default page;