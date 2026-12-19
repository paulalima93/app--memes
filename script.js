const inputBusca = document.getElementById("input-busca");
const btnBuscar = document.getElementById("btn-buscar");

btnBuscar.addEventListener("click", () => {
    const termo = inputBusca.value.trim();
    if (termo !== "") buscarMeme(termo);
});

inputBusca.addEventListener("keypress", (evento) => {
    if (evento.key === "Enter") {
        const termo = inputBusca.value.trim();
        if (termo !== "") buscarMeme(termo);
    }
});


async function buscarMeme(termoDeBusca) {
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${termoDeBusca}&limit=5`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    console.log(dados);
    console.log(dados.data[0].title);
    console.log(dados.data[0].images.fixed_height.url);
}


