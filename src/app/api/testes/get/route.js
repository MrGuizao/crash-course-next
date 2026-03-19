let list = [
    { id: 1, value: 'seu cu', },
    { id: 2, value: 'pendrive', },
    { id: 3, value: 'monitor 4k', },
    { id: 4, value: 'cadeira gaymer RGB ultra +9999', },
    { id: 5, value: 'expedition 33 e uma coquinha gelada', },
];

export const GET = async () => {
    return Response.json(list);
}

export const POST = async (req) => {
    const body = await req.json();
    const newItem = {
        id: crypto.randomUUID(),
        value: body.valor,
    }
    list.push(newItem);
    return Response.json(list);
}

// export const PUT = async (req) => {

// }

export const DELETE = async (req) => {
    const body = await req.json();
    list = list.filter(li => li.id !== body.id);
    return Response.json(list);
}













// let dados = {
//     nome: 'sonia regina castilho',
//     numero: 25,
// }

// export async function GET() {
//     return Response.json(dados);
// }

// export async function PUT(req) {
//     const body = await req.json();
//     dados.numero += 1;
//     return Response.json(dados);
// }
