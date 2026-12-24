export interface GithubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GithubCachePayload {
  fetchedAt: number;
  username: string;
  profile: GithubProfile;
  repos: GithubRepo[];
}

const USERNAME_PATTERN = /^[a-zA-Z0-9-]{1,39}$/;

export function sanitizeGithubUsername(raw: string): string {
  const trimmed = raw.trim();
  if (!USERNAME_PATTERN.test(trimmed)) return '';
  return trimmed;
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isCacheFresh(payload: GithubCachePayload | null, ttlMs: number, now = Date.now()): boolean {
  if (!payload) return false;
  return now - payload.fetchedAt < ttlMs;
}

export function filterAndSortRepos(
  repos: GithubRepo[],
  search: string,
  language: string,
  sort: 'updated' | 'stars',
): GithubRepo[] {
  const q = search.trim().toLowerCase();
  const filtered = repos.filter((repo) => {
    const langMatch = language === 'All' || (repo.language ?? 'Other') === language;
    const textMatch =
      !q ||
      repo.name.toLowerCase().includes(q) ||
      (repo.description ?? '').toLowerCase().includes(q);
    return langMatch && textMatch;
  });

  return [...filtered].sort((a, b) => {
    if (sort === 'stars') {
      return b.stargazers_count - a.stargazers_count;
    }
    return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
  });
}

export function extractLanguages(repos: GithubRepo[]): string[] {
  const set = new Set<string>();
  for (const repo of repos) {
    set.add(repo.language ?? 'Other');
  }
  return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
}
