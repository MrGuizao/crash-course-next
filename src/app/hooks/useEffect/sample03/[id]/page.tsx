'use client';

import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function UserPage({ params }: { params: { id: string } }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/users/${params.id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [params.id]);

  if (!user) return <p>Carregando...</p>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>ID: {user.id}</p>
    </div>
  );
}
