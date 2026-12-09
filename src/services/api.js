const GITHUB_API = "https://api.github.com";

async function githubFetch(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });

  if (response.status === 404) {
    return null;
  }
  if (response.status === 403 || response.status === 429) {
    throw new Error("O limite de consultas públicas do GitHub foi atingido. Tente novamente mais tarde.");
  }
  if (!response.ok) {
    throw new Error(`Não foi possível consultar o GitHub (HTTP ${response.status}).`);
  }
  return response.json();
}

export async function getUserRepos(username = "jpSantos06", signal) {
  const data = await githubFetch(
    `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`,
    signal
  );
  if (data === null) {
    throw new Error("Perfil do GitHub não encontrado.");
  }
  if (!Array.isArray(data)) {
    throw new Error("A API do GitHub retornou um formato inesperado.");
  }
  return data;
}

export async function getRepoByName(username = "jpSantos06", repoName, signal) {
  if (!repoName) return null;
  return githubFetch(
    `${GITHUB_API}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}`,
    signal
  );
}