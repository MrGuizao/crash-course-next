let condicao = true;

export async function GET() {
    return Response.json(condicao);
}
export async function PUT(req) {
    const body = await req.json();
    condicao = !body.mensagem;
    return Response.json(condicao);
}
