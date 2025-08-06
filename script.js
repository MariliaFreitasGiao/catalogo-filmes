// Lista com os 5 filmes que queremos mostrar no site
const filmesSelecionados = [
  "Spirited Away",
  "My Neighbor Totoro",
  "Princess Mononoke",
  "Howl's Moving Castle",
  "Kiki's Delivery Service",
  "Ponyo",
  "Castle in the Sky"
];

// Quando a página carregar
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("listaFilmes");
  const searchInput = document.getElementById("searchInput");
  const resultadoBusca = document.getElementById("resultadoBusca");

  try {
    // Busca todos os filmes da API Studio Ghibli
    const resposta = await fetch("https://ghibliapi.vercel.app/films");
    const todosFilmes = await resposta.json();

    // Filtra só os filmes que estão na lista selecionada
    let filmes = todosFilmes.filter(f => filmesSelecionados.includes(f.title));

    // Exibe todos os filmes inicialmente
    renderizarFilmes(filmes);

    // Ao digitar na barra de pesquisa
    searchInput.addEventListener("input", () => {
      const termo = searchInput.value.toLowerCase();

      // Procura filme com título exatamente igual (busca exata)
      const filmeExato = filmes.find(f => f.title.toLowerCase() === termo);

      if (filmeExato) {
        // Mostra o box pequeno fixo no canto superior esquerdo
        resultadoBusca.classList.add('mostrar');
        resultadoBusca.innerHTML = `
          <img src="${filmeExato.image}" alt="${filmeExato.title}">
          <div class="info">${filmeExato.title}</div>
        `;

        // Na galeria, mostra só o filme buscado
        renderizarFilmes([filmeExato]);

      } else {
        // Esconde o box fixo quando não tem busca exata
        resultadoBusca.classList.remove('mostrar');

        // Filtra os filmes que contenham o termo (busca parcial)
        const filtrados = filmes.filter(f => f.title.toLowerCase().includes(termo));
        renderizarFilmes(filtrados);
      }

      // Se o campo estiver vazio, mostra todos os filmes e esconde box
      if (termo === "") {
        resultadoBusca.classList.remove('mostrar');
        renderizarFilmes(filmes);
      }
    });

  } catch (erro) {
    container.innerHTML = "<p>Erro ao carregar os filmes 😢</p>";
    console.error(erro);
  }
});

// Função para renderizar cards na galeria
function renderizarFilmes(filmes) {
  const container = document.getElementById("listaFilmes");
  container.innerHTML = filmes.map(filme => `
    <div class="card">
      <img src="${filme.image}" alt="Capa do filme ${filme.title}">
      <div class="info">
        <h3>${filme.title}</h3>
        <p><strong>Diretor:</strong> ${filme.director}</p>
        <p><strong>Ano:</strong> ${filme.release_date}</p>
        <p>${filme.description.slice(0, 120)}...</p>
      </div>
    </div>
  `).join("");
}
