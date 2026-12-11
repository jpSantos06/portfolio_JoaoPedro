import { useEffect, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { getRepoByName } from "../services/api.js";

export default function ProjectDetail() {
  const { nomeProjeto } = useParams();
  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadProject() {
      setLoading(true);
      setError("");
      setRepo(null);
      try {
        const data = await getRepoByName("jpSantos06", nomeProjeto, controller.signal);
        if (!controller.signal.aborted) {
          if (data) setRepo(data);
          else setError("Projeto não encontrado ou não está público.");
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setError(err.message || "Não foi possível carregar o projeto.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadProject();
    return () => controller.abort();
  }, [nomeProjeto]);

  if (loading) return <p className="text-slate-500 dark:text-slate-400">Carregando detalhes do projeto...</p>;
  if (error) {
    return (
      <Card className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold">Projeto indisponível</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{error}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/projetos" variant="secondary">Voltar aos projetos</Button>
          <Button href={`https://github.com/jpSantos06/${encodeURIComponent(nomeProjeto)}`} target="_blank" rel="noreferrer">Tentar abrir no GitHub <ExternalLink size={15} /></Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/projetos" className="font-medium text-copper-600 hover:underline dark:text-copper-400">← Todos os projetos</Link>
      <Card className="mt-6">
        <p className="text-sm font-semibold tracking-[0.18em] text-copper-600 dark:text-copper-400">REPOSITÓRIO GITHUB</p>
        <h1 className="mt-3 break-words text-3xl font-bold">{repo.name}</h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{repo.description || "Este repositório não possui descrição cadastrada."}</p>
        <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
          <div><p className="text-sm text-slate-500">Linguagem principal</p><p className="mt-1 font-medium">{repo.language || "Não informada"}</p></div>
          <div><p className="text-sm text-slate-500">Estrelas</p><p className="mt-1 font-medium">{repo.stargazers_count ?? 0}</p></div>
          <div><p className="text-sm text-slate-500">Forks</p><p className="mt-1 font-medium">{repo.forks_count ?? 0}</p></div>
          <div><p className="text-sm text-slate-500">Última atualização</p><p className="mt-1 font-medium">{repo.updated_at ? new Date(repo.updated_at).toLocaleDateString("pt-BR") : "Não informada"}</p></div>
          <div><p className="text-sm text-slate-500">Visibilidade</p><p className="mt-1 font-medium">{repo.private ? "Privado" : "Público"}</p></div>
          <div><p className="text-sm text-slate-500">Licença</p><p className="mt-1 font-medium">{repo.license?.spdx_id || "Não informada"}</p></div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={repo.html_url} target="_blank" rel="noreferrer"><Github size={17} /> Abrir repositório <ExternalLink size={15} /></Button>
          {repo.homepage && <Button href={repo.homepage} variant="secondary" target="_blank" rel="noreferrer">Ver demonstração</Button>}
        </div>
      </Card>
    </div>
  );
}