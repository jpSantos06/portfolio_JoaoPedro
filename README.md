# Portfólio — João Pedro Santos Sousa

Portfólio pessoal desenvolvido com **React** e **Vite** para apresentar minha trajetória como estudante do 2º período de Engenharia da Computação, reunir projetos publicados no GitHub e destacar as tecnologias que estudo.

## Acesse o projeto

🌐 **Deploy:** [https://portfolio-joao-pedro-alpha.vercel.app/](https://portfolio-joao-pedro-alpha.vercel.app/)


## Capturas de tela

As imagens abaixo mostram a interface do portfólio em diferentes tamanhos de tela. Para adicioná-las, crie a pasta `docs/screenshots/` no repositório e salve nela os arquivos com os nomes indicados.

### Versão desktop

<img width="1346" height="599" alt="page_inicial_att" src="https://github.com/user-attachments/assets/1422e9e5-6f57-476a-9f11-243aa5aba8cb" />

<img width="1902" height="875" alt="page_projetos" src="https://github.com/user-attachments/assets/cc1030a2-ca9e-43fc-b8e0-c5c100702ea7" />

<img width="1345" height="597" alt="page_stacks_att" src="https://github.com/user-attachments/assets/385a8077-df8a-45dc-aa93-de0a0fb3adc3" />

### Versão mobile

<img width="720" height="1358" alt="page_inicial_mobile" src="https://github.com/user-attachments/assets/f997f151-b63f-477a-884d-1d88e24d1386" />

<img width="720" height="1352" alt="page_projetos_mobile" src="https://github.com/user-attachments/assets/e935e4fb-65d8-43a0-8a93-7628acaee0e5" />

<img width="720" height="1353" alt="page_stacks_mobile" src="https://github.com/user-attachments/assets/fb828997-0cc3-48a9-a9f4-c812cfdc11bc" />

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

### 1. Qual a importância de separar páginas, componentes e serviços em um projeto React?

Essa separação organiza o código por responsabilidades: **pages** cuidam das telas, **components** permitem reutilizar elementos e **services** centralizam as chamadas à API. Isso facilita a manutenção, evita repetição e torna o projeto mais fácil de expandir.

### 2. Qual o impacto de ter um projeto documentado e publicado no portfólio? Por que o README é importante para recrutadores?

Um projeto publicado e documentado demonstra minhas habilidades e minha capacidade de concluir e apresentar uma aplicação. O README é importante porque resume o objetivo, as tecnologias e as instruções do projeto, ajudando o recrutador a entender e avaliar o trabalho rapidamente.

## API do GitHub

Os projetos são consultados em `https://api.github.com/users/jpSantos06/repos`. A API pública possui limites de requisições sem autenticação; por isso, a aplicação informa quando não consegue carregar os dados e mantém um link para o perfil do GitHub como alternativa.
