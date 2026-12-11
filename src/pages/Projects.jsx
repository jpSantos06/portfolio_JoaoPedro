import { ExternalLink, Github, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { useFetchRepos } from "../hooks/useFetchRepos.js";

const FEATURED_REPO = "portfolio_JoaoPedro";

export default function Projects() {
  const { repos, loading, error } = useFetchRepos("jpSantos06");
  const sortedRepos = [...repos].sort((a, b) => {
    if (a.name === FEATURED_REPO) return -1;
    if (b.name === FEATURED_REPO) return 1;
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  return (
    <section>
      <p className="text-sm font-semibold tracking-[0.2em] text-copper-600 dark:text-copper-400">PORTFÓLIO</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Meus projetos</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">Repositórios públicos carregados diretamente do meu perfil no GitHub.</p>
      {loading && <div className="mt-10 rounded-2xl border border-slate-200 p-8 text-slate-500 dark:border-slate-800 dark:text-slate-400">Carregando projetos do GitHub...</div>}
      {error && (
        <Card className="mt-8">
          <h2 className="font-semibold text-amber-600 dark:text-amber-400">Não foi possível carregar os repositórios agora.</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{error}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Você ainda pode acessar os projetos diretamente pelo perfil:</p>
          <Button className="mt-5" href="https://github.com/jpSantos06" target="_blank" rel="noreferrer" variant="secondary">Abrir perfil <ExternalLink size={16} /></Button>
        </Card>
      )}
      {!loading && !error && repos.length === 0 && <Card className="mt-8">Nenhum repositório público foi encontrado.</Card>}
      {!loading && !error && repos.length > 0 && (
        <>
          {repos.some((repo) => repo.name === FEATURED_REPO) && (
            <div className="mt-8 flex items-center gap-2 text-sm font-medium text-copper-600 dark:text-copper-400"><Star size={16} /> Projeto em destaque</div>
          )}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {sortedRepos.map((repo) => (
              <Card key={repo.id} className={repo.name === FEATURED_REPO ? "border-copper-500/50 shadow-glow" : ""}>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="break-all text-xl font-semibold">{repo.name}</h2>
                  <Github className="shrink-0 text-copper-500" size={21} />
                </div>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-400">{repo.description || "Este repositório ainda não possui uma descrição."}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                  <span className="text-slate-500">{repo.language || "Linguagem não informada"}</span>
                  <Link className="font-semibold text-copper-600 hover:underline dark:text-copper-400" to={`/projetos/${encodeURIComponent(repo.name)}`}>Ver detalhes <span aria-hidden="true">→</span></Link>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </section>
  );
}