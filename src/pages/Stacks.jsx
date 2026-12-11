import Card from "../components/Card.jsx";

const stacks = [
  { name: "Python", category: "Linguagem", description: "Lógica de programação, estruturas de dados e desenvolvimento.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "HTML5", category: "Web", description: "Estruturação semântica e acessível de páginas web.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", category: "Web", description: "Estilização, layouts e construção de interfaces responsivas.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", category: "Linguagem", description: "Programação para web, lógica e interatividade.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", category: "Biblioteca", description: "Criação de interfaces componentizadas com foco em reutilização.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind CSS", category: "Estilização", description: "Estilização de interfaces com classes utilitárias.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Git e GitHub", category: "Versionamento", description: "Controle de versão, colaboração e publicação de projetos.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Node.js", category: "Ambiente", description: "Execução de JavaScript fora do navegador e ferramentas web.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "VS Code", category: "Ferramenta", description: "Editor utilizado no desenvolvimento e organização do código.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Vite", category: "Ferramenta", description: "Ambiente de desenvolvimento e build para aplicações front-end.", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
];

export default function Stacks() {
  return (
    <section>
      <p className="text-sm font-semibold tracking-[0.2em] text-copper-600 dark:text-copper-400">TECNOLOGIAS</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Stacks e habilidades</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">Ferramentas e tecnologias que fazem parte dos meus estudos e projetos. Estou em constante evolução e ampliando meus conhecimentos.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stacks.map(({ name, category, description, logo }) => (
          <Card key={name}>
            <div className="mb-5 flex items-start justify-between">
              <div className="inline-flex rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                <img src={logo} alt={`Logo ${name}`} className="h-[23px] w-[23px] object-contain" />
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">{category}</span>
            </div>
            <h2 className="font-semibold">{name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}