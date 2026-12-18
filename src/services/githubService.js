import profile from "../data/profile";

const username = profile.github.username;
let cache;

async function consultarPerfil() {
  const url = "https://api.github.com/users/" + encodeURIComponent(username);
  const [userResponse, reposResponse] = await Promise.all([
    fetch(url),
    fetch(url + "/repos?per_page=100"),
  ]);
  if (!userResponse.ok) return null;

  const user = await userResponse.json();
  const repos = reposResponse.ok ? await reposResponse.json() : null;
  return {
    repos: user.public_repos,
    followers: user.followers,
    stars: repos?.reduce((total, repo) => total + repo.stargazers_count, 0),
  };
}

export async function fetchGitHubStats() {
  if (!username) return null;
  if (!cache) cache = consultarPerfil().catch(() => null);
  return cache;
}
