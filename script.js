const inputBusca = document.getElementById("input-busca");
const btnBuscar = document.getElementById("btn-buscar");
const textoLoading = document.getElementById("texto-loading");
const textoErro = document.getElementById("texto-erro");
const galeria = document.getElementById("galeria-memes");


async function buscarMeme(termoDeBusca) {
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${termoDeBusca}&limit=12`;

    try {
        prepararTelaParaBusca();

        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.data.length === 0) {
            throw new Error("Nenhum GIF encontrado.");
        }

        textoLoading.classList.add("escondido");

        dados.data.forEach(gif => {
            const img = document.createElement("img");
            img.src = gif.images.fixed_height.url;
            //O || serve como plano B: se algum GIF 
            // vier sem título da API, ele usa "Meme gerado" no lugar!
            img.alt = gif.title || "Meme gerado";

            galeria.appendChild(img);
        });

    } catch (erro) {
        console.error("Erro na busca:", erro);
        textoLoading.classList.add("escondido");
        textoErro.classList.remove("escondido");
    }
}

function prepararTelaParaBusca() {
    galeria.innerHTML = "";
    textoErro.classList.add("escondido");
    textoLoading.classList.remove("escondido");
}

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




