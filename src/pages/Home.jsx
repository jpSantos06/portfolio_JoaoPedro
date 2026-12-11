import { ArrowRight, Github, Code2, Terminal, Cpu } from "lucide-react";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";

const highlights = [
  { icon: Code2, title: "Desenvolvimento web", text: "Tenho praticado a criação de interfaces e aplicações com React e Tailwind CSS." },
  { icon: Terminal, title: "Lógica e programação", text: "Também estudo Python e os fundamentos que ajudam a resolver problemas com código." },
  { icon: Cpu, title: "Engenharia da Computação", text: "Meu curso amplia meu contato com diferentes áreas da computação e da tecnologia." },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-copper-500/30 bg-copper-500/10 px-4 py-2 text-sm font-medium text-copper-600 dark:text-copper-300">
            <span className="h-2 w-2 rounded-full bg-copper-400" /> Estudante de Engenharia da Computação · 2º período
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-6xl">
            Olá, sou <span className="text-copper-500">João Pedro</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Sou estudante de Engenharia da Computação e uso este espaço para reunir meus projetos, compartilhar o que venho aprendendo e acompanhar minha evolução na programação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projetos">Conheça meus projetos <ArrowRight size={17} /></Button>
            <Button href="https://github.com/jpSantos06" variant="secondary" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</Button>
          </div>
        </div>
        <div className="mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[2rem] border border-slate-300 dark:border-slate-700">
          <img
            src="/foto-perfil.jpeg.jpeg"
            alt="Foto de perfil de João Pedro"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
      <section>
        <div className="mb-7">
          <p className="text-sm font-semibold tracking-[0.14em] text-copper-600 dark:text-copper-400">UM POUCO SOBRE MIM</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">O que tenho estudado</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
            Estou no começo da minha trajetória na área e gosto de transformar os conteúdos das aulas em pequenas experiências práticas. Estas são algumas das áreas que fazem parte dos meus estudos.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <div className="mb-4 inline-flex rounded-lg bg-copper-500/10 p-3 text-copper-600 dark:text-copper-400"><Icon size={22} /></div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{text}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}