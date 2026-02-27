// app/teste/page.tsx
async function buscarDados():Promise<never> {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  throw new Error("Erro proposital ao buscar dados");
}

export default async function Page() {
  const dados = await buscarDados();
  return <h1>{dados}</h1>;
}