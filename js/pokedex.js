const URL_API = 'https://pokeapi.co/api/v2/pokemon/';

const TIPOS = {
  normal: 'Normal', fire: 'Fogo', water: 'Água', grass: 'Planta', electric: 'Elétrico',
  ice: 'Gelo', fighting: 'Lutador', poison: 'Venenoso', ground: 'Terra', flying: 'Voador',
  psychic: 'Psíquico', bug: 'Inseto', rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão',
  steel: 'Aço', fairy: 'Fada',
};

const STATS = {
  hp: 'HP', attack: 'Ataque', defense: 'Defesa',
  'special-attack': 'Ataque Esp.', 'special-defense': 'Defesa Esp.', speed: 'Velocidade',
};

// Busca vários Pokémon em paralelo pelos ids.
function buscarPokemons(ids) {
  return Promise.all(ids.map(async (id) => {
    const resposta = await fetch(URL_API + id);
    if (!resposta.ok) throw new Error('Falha ao buscar o Pokémon ' + id);
    return resposta.json();
  }));
}

function formatarNumero(id) {
  return '#' + String(id).padStart(3, '0');
}

// Cria um badge para cada tipo do Pokémon (a cor vem do css/style.css).
function criarTipos(pokemon) {
  return pokemon.types.map((t) => {
    const badge = document.createElement('span');
    badge.className = `badge tipo tipo-${t.type.name} me-1`;
    badge.textContent = TIPOS[t.type.name];
    return badge;
  });
}

// Marcações do usuário: cada uma é uma lista de ids salva no localStorage.
const MARCACOES = {
  favoritos: { icone: 'star', marcado: 'Remover dos favoritos', desmarcado: 'Adicionar aos favoritos' },
  capturados: { icone: 'check-circle', marcado: 'Remover dos capturados', desmarcado: 'Marcar como capturado' },
};

function lerLista(chave) {
  return JSON.parse(localStorage.getItem(chave)) || [];
}

function alternarNaLista(chave, id) {
  const ids = lerLista(chave);
  const novos = ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id];
  localStorage.setItem(chave, JSON.stringify(novos));
  return novos.includes(id);
}

function mostrarMarcacao(botao, chave, marcado) {
  const m = MARCACOES[chave];
  botao.querySelector('i').className = 'bi bi-' + (marcado ? m.icone + '-fill' : m.icone);
  // O botão só tem ícone: o texto aparece ao passar o mouse (title) e é lido por leitores de tela (aria-label).
  botao.title = marcado ? m.marcado : m.desmarcado;
  botao.setAttribute('aria-label', botao.title);
  botao.setAttribute('aria-pressed', marcado); // também usado no CSS para colorir o botão marcado
}

// Cria a coluna com o card de um Pokémon.
function criarCard(pokemon) {
  const coluna = document.createElement('div');
  coluna.className = 'col';
  coluna.innerHTML = `
    <article class="card card-pokemon h-100">
      <img class="card-img-top" width="200" height="200" loading="lazy">
      <div class="card-body">
        <p class="card-text text-muted mb-1 numero"></p>
        <h2 class="card-title h5 text-capitalize"></h2>
        <p class="card-text tipos"></p>
        <div class="d-flex flex-wrap gap-1">
          <button type="button" class="btn btn-primary btn-sm btn-detalhes">Detalhes</button>
          <button type="button" class="btn btn-sm btn-marcacao marcacao-favoritos" data-lista="favoritos"><i aria-hidden="true"></i></button>
          <button type="button" class="btn btn-sm btn-marcacao marcacao-capturados" data-lista="capturados"><i aria-hidden="true"></i></button>
        </div>
      </div>
    </article>`;

  const imagem = coluna.querySelector('img');
  imagem.src = pokemon.sprites.other['official-artwork'].front_default;
  imagem.alt = pokemon.name;
  coluna.querySelector('.numero').textContent = formatarNumero(pokemon.id);
  coluna.querySelector('.card-title').textContent = pokemon.name;
  coluna.querySelector('.tipos').append(...criarTipos(pokemon));

  coluna.querySelector('.btn-detalhes').addEventListener('click', () => abrirModal(pokemon));

  coluna.querySelectorAll('[data-lista]').forEach((botao) => {
    const chave = botao.dataset.lista;
    mostrarMarcacao(botao, chave, lerLista(chave).includes(pokemon.id));
    botao.addEventListener('click', () => {
      mostrarMarcacao(botao, chave, alternarNaLista(chave, pokemon.id));
    });
  });

  return coluna;
}

// Preenche o modal com os detalhes do Pokémon e o abre.
function abrirModal(pokemon) {
  document.getElementById('modal-titulo').textContent = formatarNumero(pokemon.id) + ' ' + pokemon.name;
  const imagem = document.getElementById('modal-imagem');
  imagem.src = pokemon.sprites.other['official-artwork'].front_default;
  imagem.alt = pokemon.name;
  document.getElementById('modal-tipos').replaceChildren(...criarTipos(pokemon));
  document.getElementById('modal-altura').textContent = pokemon.height / 10;
  document.getElementById('modal-peso').textContent = pokemon.weight / 10;
  document.getElementById('modal-habilidades').textContent =
    pokemon.abilities.map((a) => a.ability.name.replace('-', ' ')).join(', ');

  const stats = document.getElementById('modal-stats');
  stats.replaceChildren();
  pokemon.stats.forEach((s) => {
    const rotulo = document.createElement('small');
    rotulo.textContent = STATS[s.stat.name] + ': ' + s.base_stat;

    const barra = document.createElement('div');
    barra.className = 'progress mb-2';
    barra.setAttribute('role', 'progressbar');
    barra.setAttribute('aria-label', STATS[s.stat.name]);
    barra.setAttribute('aria-valuenow', s.base_stat);
    barra.setAttribute('aria-valuemin', 0);
    barra.setAttribute('aria-valuemax', 255);

    const preenchimento = document.createElement('div');
    preenchimento.className = 'progress-bar';
    preenchimento.style.width = (s.base_stat / 255) * 100 + '%';

    barra.append(preenchimento);
    stats.append(rotulo, barra);
  });

  bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-pokemon')).show();
}

// Página da Pokédex: lista, busca e filtros.

const lista = document.getElementById('lista-pokemons');
const mensagem = document.getElementById('mensagem');
const busca = document.getElementById('busca');
const filtroTipo = document.getElementById('filtro-tipo');
const soFavoritos = document.getElementById('so-favoritos');
const soCapturados = document.getElementById('so-capturados');

let pokemons = [];

// Preenche o select com os tipos.
for (const [valor, nome] of Object.entries(TIPOS)) {
  filtroTipo.append(new Option(nome, valor));
}

function exibir(pokemonsExibidos) {
  lista.replaceChildren(...pokemonsExibidos.map(criarCard));
  mensagem.textContent = pokemonsExibidos.length ? '' : 'Nenhum Pokémon encontrado.';
}

function filtrar() {
  if (!pokemons.length) return; // ainda carregando: o filtro é aplicado quando os dados chegarem

  const termo = busca.value.trim().toLowerCase().replace(/^#?0*/, '');
  const tipo = filtroTipo.value;
  const favoritos = lerLista('favoritos');
  const capturados = lerLista('capturados');

  exibir(pokemons.filter((p) =>
    (p.name.includes(termo) || String(p.id) === termo) &&
    (!tipo || p.types.some((t) => t.type.name === tipo)) &&
    (!soFavoritos.checked || favoritos.includes(p.id)) &&
    (!soCapturados.checked || capturados.includes(p.id))
  ));
}

async function iniciar() {
  try {
    const ids = Array.from({ length: 151 }, (_, i) => i + 1);
    pokemons = await buscarPokemons(ids);
    filtrar(); // respeita o que o usuário já digitou ou marcou durante o carregamento
  } catch {
    mensagem.textContent = 'Não foi possível carregar os Pokémon. Tente novamente mais tarde.';
  }
}

busca.addEventListener('input', filtrar);
filtroTipo.addEventListener('change', filtrar);
soFavoritos.addEventListener('change', filtrar);
soCapturados.addEventListener('change', filtrar);

// Com um filtro de marcação ligado, desmarcar tira o card da lista.
lista.addEventListener('click', (evento) => {
  if ((soFavoritos.checked || soCapturados.checked) && evento.target.closest('[data-lista]')) filtrar();
});
iniciar();
