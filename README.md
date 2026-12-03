# Biblioteca de Harry Potter

Aplicação mobile desenvolvida com **Ionic + Angular**, utilizando **NgModules**, para consultar os livros da saga Harry Potter por meio da PotterAPI.

## Funcionalidades
- Busca dos livros somente após clicar em **Buscar Livros**.
- Listagem dinâmica com título e ano de publicação.
- Seleção de um livro e card com título, ano e capa.
- Indicador de carregamento e mensagem de erro com possibilidade de nova tentativa.
- Interface responsiva com componentes Ionic.

## Tecnologias
Ionic Framework, Angular, TypeScript, HttpClient, RxJS (Observable/subscribe) e PotterAPI.

## API
`GET https://potterapi-fedeperin.vercel.app/en/books`

Os dados são obtidos da API; os livros não são cadastrados manualmente.

## Requisitos
Instale Node.js (versão LTS) e npm. Instale o Ionic CLI: `npm install -g @ionic/cli`.

## Instalação e execução
1. Clone/baixe este repositório e abra a pasta no terminal.
2. Execute `npm install`.
3. Execute `ionic serve`.
4. Para encerrar, pressione `Ctrl + C`.

Para gerar a versão de produção: `npm run build`.

## Estrutura
```text
src/app/
├── models/livro.ts
├── services/livros.service.ts
├── pages/home/
│   ├── home.module.ts
│   ├── home.page.html
│   ├── home.page.scss
│   └── home.page.ts
├── app.module.ts
└── app-routing.module.ts
src/theme/variables.scss
src/global.scss
```

## Arquitetura
O projeto usa NgModules (não standalone). `AppModule` configura `HttpClientModule`; `HomePageModule` declara a tela; `LivrosService` centraliza a chamada HTTP e retorna Observable; `HomePage` controla a busca, estados, seleção e apresentação.

## Autor
Projeto acadêmico — Revisão da AV2 de Mobile.
