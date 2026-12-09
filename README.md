# Portfólio — João Pedro Santos Sousa

Portfólio pessoal desenvolvido com **React** e **Vite** para apresentar minha trajetória como estudante do 2º período de Engenharia da Computação, reunir projetos publicados no GitHub e destacar as tecnologias que estudo.

## Acesse o projeto

🌐 **Deploy:** [https://portfolio-joao-pedro-alpha.vercel.app/](https://portfolio-joao-pedro-alpha.vercel.app/)

💻 **Repositório:** [github.com/jpSantos06/portfolio_JoaoPedro](https://github.com/jpSantos06/portfolio_JoaoPedro)

## Capturas de tela

As imagens abaixo mostram a interface do portfólio em diferentes tamanhos de tela. Para adicioná-las, crie a pasta `docs/screenshots/` no repositório e salve nela os arquivos com os nomes indicados.

### Versão desktop

<!-- Coloque a captura de tela desktop em docs/screenshots/desktop.png -->
![Portfólio — versão desktop](./docs/screenshots/desktop.png)

### Versão mobile

<!-- Coloque a captura de tela mobile em docs/screenshots/mobile.png -->
![Portfólio — versão mobile](./docs/screenshots/mobile.png)

## Funcionalidades

- Página inicial com apresentação pessoal.
- Listagem dinâmica dos repositórios públicos do perfil GitHub.
- Destaque automático para o repositório `portfolio_JoaoPedro`, quando disponível.
- Página individual de cada projeto com descrição, linguagem, estatísticas e links.
- Seção de stacks e habilidades.
- Alternância entre tema escuro e claro, com preferência salva no `localStorage`.
- Estados de carregamento, erros e alternativa para acessar o perfil quando a API estiver indisponível.
- Layout responsivo para dispositivos móveis e desktops.

## Tecnologias utilizadas

- React 18
- Vite
- JavaScript
- Tailwind CSS 3
- React Router DOM
- Context API e Hooks
- Lucide React
- API REST pública do GitHub

## Como executar localmente

**Pré-requisitos:** Node.js 18 ou superior e npm.

1. Clone o repositório:

   ```bash
   git clone https://github.com/jpSantos06/portfolio_JoaoPedro.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd portfolio_JoaoPedro
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço informado pelo Vite (normalmente http://localhost:5173).

### Build de produção

Para gerar e visualizar a versão de produção localmente:

```bash
npm run build
npm run preview
```

## Deploy

A aplicação está publicada na **Vercel** e pode ser acessada pelo link:

**[https://portfolio-joao-pedro-alpha.vercel.app/](https://portfolio-joao-pedro-alpha.vercel.app/)**

O arquivo `vercel.json` configura o redirecionamento das rotas para `index.html`, permitindo que o React Router trate os caminhos da aplicação e que páginas internas possam ser acessadas diretamente.

## Organização do projeto

```text
src/
├── components/
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   └── Layout.jsx
├── contexts/
│   └── ThemeContext.jsx
├── hooks/
│   ├── useFetchRepos.js
│   └── useTheme.js
├── pages/
│   ├── Home.jsx
│   ├── ProjectDetail.jsx
│   ├── Projects.jsx
│   └── Stacks.jsx
├── services/
│   └── api.js
├── App.jsx
├── index.css
└── main.jsx
```

## Reflexões

### 1. Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?

Separar páginas, componentes reutilizáveis e serviços de API é fundamental para manter um projeto React organizado à medida que ele cresce. Essa divisão estabelece responsabilidades claras e reduz o acoplamento entre as partes da aplicação.

A pasta **pages** reúne os componentes que representam as telas e rotas do sistema. Cada página organiza o conteúdo e o comportamento específicos daquele endereço, como a apresentação inicial, a listagem de projetos ou os detalhes de um repositório. Isso facilita entender o fluxo de navegação e localizar funcionalidades relacionadas a uma tela.

A pasta **components** concentra elementos de interface que podem ser utilizados em várias páginas, como cabeçalho, rodapé, botões e cartões. A reutilização evita duplicação de código e ajuda a manter consistência visual e comportamental. Se o estilo de um botão precisar mudar, por exemplo, a alteração pode ser feita em um único componente e refletir em todos os lugares em que ele é utilizado.

A pasta **services** isola a comunicação com serviços externos. Neste projeto, `api.js` centraliza as requisições HTTP à API do GitHub, o tratamento de respostas e os erros. Assim, as páginas não precisam conhecer os detalhes de URLs, cabeçalhos ou códigos de resposta. Se a API mudar, a manutenção fica concentrada nessa camada.

Essa arquitetura também facilita testes, manutenção, colaboração entre desenvolvedores e evolução do sistema. Cada parte pode ser alterada com menor risco de afetar responsabilidades que não estão relacionadas. Em resumo, separar pages, components e services favorece legibilidade, reutilização, baixo acoplamento e escalabilidade, tornando o projeto mais simples de compreender e desenvolver ao longo do tempo.

### 2. Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?

Ter um projeto documentado e publicado no portfólio demonstra que o desenvolvedor consegue ir além de escrever código: também sabe organizar, finalizar, disponibilizar e apresentar uma aplicação. Um projeto acessível publicamente permite que outras pessoas conheçam o resultado, naveguem pela interface e avaliem na prática as habilidades utilizadas no desenvolvimento.

A documentação é importante porque explica o propósito do projeto, as tecnologias escolhidas, suas funcionalidades e como executar a aplicação. Isso transmite organização, clareza e cuidado com a manutenção do software. Também facilita que outros desenvolvedores entendam o código e contribuam para sua evolução.

O README costuma ser uma das primeiras coisas que um recrutador consulta porque funciona como a apresentação do repositório. Antes mesmo de analisar os arquivos, ele pode entender rapidamente o que foi desenvolvido, quais ferramentas foram utilizadas, como visualizar o resultado e quais problemas o projeto se propõe a resolver. Um README claro, completo e com imagens ajuda a criar uma boa primeira impressão e torna a avaliação do trabalho mais simples.

Portanto, manter projetos publicados e bem documentados fortalece o portfólio profissional, dá visibilidade às competências técnicas e demonstra responsabilidade durante todo o ciclo de desenvolvimento de software.

## API do GitHub

Os projetos são consultados em `https://api.github.com/users/jpSantos06/repos`. A API pública possui limites de requisições sem autenticação; por isso, a aplicação informa quando não consegue carregar os dados e mantém um link para o perfil do GitHub como alternativa.
