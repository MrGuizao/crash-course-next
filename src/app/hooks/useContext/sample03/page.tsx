"use client";
import { useTodo } from "./context/use3Sample";

const Page = () => {
  const { todos, tasks, handleSubmit, handleChange } = useTodo();

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={tasks.name}
          onChange={handleChange}
          placeholder="New to do..."
          required
        />
        <button>add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.name}</li>
        ))}
      </ul>
    </>
  );
};

export default Page;
