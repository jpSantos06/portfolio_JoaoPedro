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
      <p className="text-sm font-semibold tracking-[0.14em] text-copper-600 dark:text-copper-400">PROJETOS NO GITHUB</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Projetos que venho desenvolvendo</h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
        Aqui estão alguns dos repositórios públicos do meu GitHub. A lista é atualizada diretamente pelo próprio perfil, então novos projetos aparecem por aqui.
      </p>
      {loading && <div className="mt-10 rounded-xl border border-slate-200 p-8 text-slate-500 dark:border-slate-800 dark:text-slate-400">Carregando projetos do GitHub...</div>}
      {error && (
        <Card className="mt-8">
          <h2 className="font-semibold text-amber-600 dark:text-amber-400">Não foi possível carregar os repositórios agora.</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{error}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Você ainda pode consultar todos os projetos diretamente no GitHub:</p>
          <Button className="mt-5" href="https://github.com/jpSantos06" target="_blank" rel="noreferrer" variant="secondary">Abrir perfil <ExternalLink size={16} /></Button>
        </Card>
      )}
      {!loading && !error && repos.length === 0 && <Card className="mt-8">Nenhum repositório público foi encontrado.</Card>}
      {!loading && !error && repos.length > 0 && (
        <>
          {repos.some((repo) => repo.name === FEATURED_REPO) && (
            <div className="mt-8 flex items-center gap-2 text-sm font-medium text-copper-600 dark:text-copper-400"><Star size={15} /> Meu portfólio</div>
          )}
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {sortedRepos.map((repo) => (
              <Card key={repo.id} className={repo.name === FEATURED_REPO ? "border-copper-500/50" : ""}>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="break-all text-lg font-semibold">{repo.name}</h2>
                  <Github className="shrink-0 text-copper-500" size={20} />
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{repo.description || "Ainda não adicionei uma descrição a este repositório."}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500">
                    <span>{repo.language || "Linguagem não informada"}</span>
                    {repo.updated_at && <span>Atualizado em {new Date(repo.updated_at).toLocaleDateString("pt-BR")}</span>}
                  </div>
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