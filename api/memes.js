export default async function handler(req, res) {
    const termo = req.query.q;
    const apiKey = process.env.API_KEY;

    const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${encodeURIComponent(termo)}&limit=12`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        res.status(200).json(dados);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar memes no servidor." });
    }
}