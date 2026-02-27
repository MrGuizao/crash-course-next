// captura erros de runtime que acontecem naquela rota ou abaixo dela.
// precisa ser client component.
// use para mostrar fallback de erro e permitir retry.
"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div>
      <p>Deu erro 😵</p>
      <p>{error.message}</p>
      <button onClick={reset}>Tentar novamente</button>
    </div>
  );
}
