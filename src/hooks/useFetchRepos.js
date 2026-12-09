import { useEffect, useState } from "react";
import { getUserRepos } from "../services/api.js";

export function useFetchRepos(username = "jpSantos06") {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      setLoading(true);
      setError("");
      try {
        const data = await getUserRepos(username, controller.signal);
        if (!controller.signal.aborted) setRepos(data);
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setError(err.message || "Erro inesperado ao carregar repositórios.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRepos();
    return () => controller.abort();
  }, [username]);

  return { repos, loading, error };
}