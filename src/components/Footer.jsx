import { Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">João Pedro Santos Sousa</p>
          <p className="mt-1 text-sm text-slate-500">Engenharia da Computação · 2º período</p>
        </div>
        <a href="https://github.com/jpSantos06" target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-flex w-fit items-center gap-2 text-sm text-slate-500 transition hover:text-copper-500">
          <Github size={19} /> GitHub
        </a>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} · Desenvolvido com React e Tailwind CSS.</p>
      </div>
    </footer>
  );
}