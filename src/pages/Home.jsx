import { ArrowRight, Github, Code2, Terminal, Cpu } from "lucide-react";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";

const highlights = [
  { icon: Code2, title: "Desenvolvimento", text: "Construindo aplicações e interfaces web." },
  { icon: Terminal, title: "Aprendizado contínuo", text: "Praticando lógica, programação e novas ferramentas." },
  { icon: Cpu, title: "Engenharia", text: "Conectando software, hardware e tecnologia." },
];

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" /> Estudante de Engenharia da Computação · 2º período
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-6xl">
            Olá, eu sou <span className="text-cyan-500">João Pedro</span>.
            <br />Transformando curiosidade em tecnologia.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Sou João Pedro Santos Sousa, estudante de Engenharia da Computação e entusiasta do desenvolvimento de software. Estou construindo minha trajetória na programação, explorando tecnologias e transformando aprendizado em projetos práticos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projetos">Conheça meus projetos <ArrowRight size={17} /></Button>
            <Button href="https://github.com/jpSantos06" variant="secondary" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</Button>
          </div>
        </div>
        <div className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-[2rem] border-2 border-dashed border-slate-300 bg-slate-100/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/40">
          <div>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500"><Github size={30} /></div>
            <p className="font-medium text-slate-500 dark:text-slate-400">Espaço reservado para foto</p>
            <p className="mt-2 text-xs text-slate-400">Adicione sua imagem futuramente</p>
          </div>
        </div>
      </section>
      <section>
        <div className="mb-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-cyan-600 dark:text-cyan-400">UM POUCO SOBRE MIM</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">Interesse em aprender e construir</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <div className="mb-5 inline-flex rounded-xl bg-cyan-500/10 p-3 text-cyan-600 dark:text-cyan-400"><Icon size={23} /></div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{text}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}