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
    fetch('http://localhost:3001/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h1>Lista de Usuários</h1>

      {users.map(user => (
        <Link
          key={user.id}
          href={`/hooks/useEffect/sample03/${user.id}`}
        >
          {user.name} (ID: {user.id})
        </Link>
      ))}
    </div>
  );
}
