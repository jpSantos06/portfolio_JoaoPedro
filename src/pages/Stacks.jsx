import { Code2, FileCode2, GitBranch, Monitor, Palette, Terminal, Cpu, Database, Braces } from "lucide-react";
import Card from "../components/Card.jsx";

const stacks = [
  { name: "Python", category: "Linguagem", description: "Lógica de programação, estruturas de dados e desenvolvimento.", icon: Terminal },
  { name: "HTML5", category: "Web", description: "Estruturação semântica e acessível de páginas web.", icon: FileCode2 },
  { name: "CSS", category: "Web", description: "Estilização, layouts e construção de interfaces responsivas.", icon: Palette },
  { name: "JavaScript", category: "Linguagem", description: "Programação para web, lógica e interatividade.", icon: Braces },
  { name: "React", category: "Biblioteca", description: "Criação de interfaces componentizadas com foco em reutilização.", icon: Code2 },
  { name: "Tailwind CSS", category: "Estilização", description: "Estilização de interfaces com classes utilitárias.", icon: Palette },
  { name: "Git e GitHub", category: "Versionamento", description: "Controle de versão, colaboração e publicação de projetos.", icon: GitBranch },
  { name: "Node.js", category: "Ambiente", description: "Execução de JavaScript fora do navegador e ferramentas web.", icon: Database },
  { name: "VS Code", category: "Ferramenta", description: "Editor utilizado no desenvolvimento e organização do código.", icon: Monitor },
  { name: "Vite", category: "Ferramenta", description: "Ambiente de desenvolvimento e build para aplicações front-end.", icon: Cpu },
];

export default function Stacks() {
  return (
    <section>
      <p className="text-sm font-semibold tracking-[0.2em] text-cyan-600 dark:text-cyan-400">TECNOLOGIAS</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Stacks e habilidades</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">Ferramentas e tecnologias que fazem parte dos meus estudos e projetos. Estou em constante evolução e ampliando meus conhecimentos.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stacks.map(({ name, category, description, icon: Icon }) => (
          <Card key={name}>
            <div className="mb-5 flex items-start justify-between">
              <div className="inline-flex rounded-xl bg-cyan-500/10 p-3 text-cyan-600 dark:text-cyan-400"><Icon size={23} /></div>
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