import { Code2, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.js";

const navItems = [
  { to: "/", label: "Início", end: true },
  { to: "/projetos", label: "Projetos" },
  { to: "/stacks", label: "Stacks" },
  { to: "/contato", label: "Contato" },
];

const navClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-copper-400 ${isActive ? "text-copper-400" : "text-slate-600 dark:text-slate-300"}`;

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-midnight/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight text-slate-900 dark:text-white" onClick={() => setMenuOpen(false)}>
          <span className="rounded-lg bg-copper-400/10 p-2 text-copper-500"><Code2 size={20} /></span>
          João Pedro
        </Link>

        <nav className="hidden items-center gap-8 sm:flex" aria-label="Navegação principal">
          {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>{item.label}</NavLink>)}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} type="button" aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"} className="rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:border-copper-400 dark:border-slate-700 dark:text-slate-200">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className="rounded-xl border border-slate-200 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200 sm:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-slate-200 px-5 py-4 dark:border-slate-800 sm:hidden" aria-label="Navegação móvel">
          {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={navClass} onClick={() => setMenuOpen(false)}>{item.label}</NavLink>)}
        </nav>
      )}
    </header>
  );
}