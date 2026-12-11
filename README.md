# Pokédex Web

Aplicação web que lista os 151 Pokémon da primeira geração, com busca, filtros, detalhes de cada Pokémon e marcação de favoritos e capturados. Projeto de estudo desenvolvido do zero com HTML, CSS, JavaScript e Bootstrap.

**Acesse:**  [henriquebfernandes.github.io.](https://henriquebfernandes.github.io/pokedex-web/)

## Funcionalidades

- **Lista dos 151 Pokémon** carregada da [PokéAPI](https://pokeapi.co), com indicador de carregamento e mensagem de erro caso a API não responda.
- **Busca** por nome ou número (ex.: `pikachu`, `25` ou `#025`).
- **Filtro por tipo** (Fogo, Água, Planta...).
- **Favoritos e capturados:** cada Pokémon pode ser marcado, e os filtros "Só favoritos" e "Só capturados" mostram apenas os marcados. As marcações ficam salvas no navegador (`localStorage`).
- **Modal de detalhes** com imagem, tipos, altura, peso, habilidades e atributos em barras.
- **Carousel** de destaques na página inicial.
- **Formulário de sugestão** com validação em JavaScript (nome, e-mail e mensagem).
- **Layout responsivo**, do celular ao computador.

## Tecnologias

- **HTML5** semântico
- **CSS3** com estilos próprios (`css/style.css`)
- **JavaScript** puro (consumo de API, manipulação do DOM, `localStorage`, validação)
- **Bootstrap 5.3** (grid e componentes: Navbar, Cards, Buttons, Forms, Carousel, Modal, Badges, Progress, Spinner)
- **Bootstrap Icons**

## Estrutura

```
index.html      Página inicial (apresentação e carousel)
pokedex.html    Lista, busca, filtros e modal de detalhes
sobre.html      Sobre o projeto e formulário de sugestão
css/style.css   Estilos próprios
js/pokedex.js   Lógica da Pokédex
js/contato.js   Validação do formulário
img/            Favicon
```

## Créditos

- Dados e imagens: [PokéAPI](https://pokeapi.co).
- Pokémon é marca de seus respectivos donos. Este é um projeto de estudo, sem fins comerciais.
