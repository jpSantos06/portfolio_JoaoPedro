import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">João Pedro Santos Sousa</p>
          <p className="mt-1 text-sm text-slate-500">Engenharia da Computação · 2º período</p>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <a href="https://github.com/jpSantos06" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-cyan-500"><Github size={19} /></a>
          <a href="mailto:" aria-label="Enviar e-mail" className="transition hover:text-cyan-500"><Mail size={19} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-cyan-500"><Linkedin size={19} /></a>
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} · Desenvolvido com React e Tailwind CSS.</p>
      </div>
    </footer>
  );
}