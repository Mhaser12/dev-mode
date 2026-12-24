import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, RefreshCw, Search, Star } from 'lucide-react';
import { GITHUB_CONFIG } from '../data/devmodeV2Data';
import {
  extractLanguages,
  filterAndSortRepos,
  isCacheFresh,
  isSafeHttpUrl,
  sanitizeGithubUsername,
  type GithubCachePayload,
  type GithubProfile,
  type GithubRepo,
} from '../utils/githubService';

interface GithubSectionProps {
  onInteract?: () => void;
}

const CACHE_KEY_PREFIX = 'devmode_github_cache_v1_';

function readCache(username: string): GithubCachePayload | null {
  try {
    const raw = localStorage.getItem(`${CACHE_KEY_PREFIX}${username.toLowerCase()}`);
    if (!raw) return null;
    return JSON.parse(raw) as GithubCachePayload;
  } catch {
    return null;
  }
}

function writeCache(payload: GithubCachePayload): void {
  try {
    localStorage.setItem(
      `${CACHE_KEY_PREFIX}${payload.username.toLowerCase()}`,
      JSON.stringify(payload),
    );
  } catch {
    // Ignore storage quota errors safely
  }
}

export function GithubSection({ onInteract }: GithubSectionProps) {
  const [usernameInput, setUsernameInput] = useState(GITHUB_CONFIG.username);
  const [activeUsername, setActiveUsername] = useState(GITHUB_CONFIG.username);
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [usingCache, setUsingCache] = useState(false);

  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('All');
  const [sortBy, setSortBy] = useState<'updated' | 'stars'>('updated');

  const fetchGithub = useCallback(async (rawUser: string, forceRefresh = false) => {
    const cleanUser = sanitizeGithubUsername(rawUser);
    if (!cleanUser) {
      setErrorMsg('Enter a valid GitHub username (letters, numbers, hyphens only).');
      setLoading(false);
      return;
    }

    const cached = readCache(cleanUser);
    if (!forceRefresh && isCacheFresh(cached, GITHUB_CONFIG.cacheTtlMs)) {
      setProfile(cached!.profile);
      setRepos(cached!.repos);
      setUsingCache(true);
      setErrorMsg(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setUsingCache(false);

    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`, {
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=18`,
          { headers: { Accept: 'application/vnd.github+json' } },
        ),
      ]);

      if (profileRes.status === 403 || reposRes.status === 403) {
        throw new Error('GitHub public API rate limit reached. Try again later or view profile directly.');
      }
      if (profileRes.status === 404) {
        throw new Error(`GitHub user "${cleanUser}" was not found.`);
      }
      if (!profileRes.ok || !reposRes.ok) {
        throw new Error('Unable to reach GitHub right now.');
      }

      const profileJson = (await profileRes.json()) as GithubProfile;
      const reposJson = (await reposRes.json()) as GithubRepo[];
      const safeRepos = Array.isArray(reposJson) ? reposJson : [];

      setProfile(profileJson);
      setRepos(safeRepos);
      writeCache({
        fetchedAt: Date.now(),
        username: cleanUser,
        profile: profileJson,
        repos: safeRepos,
      });
    } catch (err) {
      if (cached) {
        setProfile(cached.profile);
        setRepos(cached.repos);
        setUsingCache(true);
      }
      setErrorMsg(err instanceof Error ? err.message : 'Network error fetching GitHub data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGithub(activeUsername);
  }, [activeUsername, fetchGithub]);

  const languages = useMemo(() => extractLanguages(repos), [repos]);
  const visibleRepos = useMemo(
    () => filterAndSortRepos(repos, search, language, sortBy),
    [repos, search, language, sortBy],
  );

  const handleLoadUser = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeGithubUsername(usernameInput);
    if (!cleaned) {
      setErrorMsg('Invalid username format.');
      return;
    }
    setLanguage('All');
    setActiveUsername(cleaned);
    onInteract?.();
  };

  return (
    <section
      id="github"
      className="border-b border-[#262626] bg-[#111111] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D00]">
              06A. Public Feed
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
            >
              GITHUB TRANSMISSION.
            </motion.h2>
          </div>

          <form onSubmit={handleLoadUser} className="flex flex-wrap items-center gap-2">
            <label htmlFor="github-username" className="sr-only">
              GitHub username
            </label>
            <input
              id="github-username"
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="GitHub username"
              className="min-h-[42px] border border-[#262626] bg-[#090909] px-3.5 py-2 font-mono text-xs text-[#F5F3EE] placeholder:text-[#6E6C66] focus:border-[#C6FF00] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[42px] bg-[#C6FF00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#090909] hover:bg-[#F5F3EE]"
            >
              Load Feed
            </button>
            <button
              type="button"
              onClick={() => fetchGithub(activeUsername, true)}
              aria-label="Refresh GitHub data"
              className="flex h-[42px] w-[42px] items-center justify-center border border-[#262626] bg-[#090909] text-[#F5F3EE] hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
            </button>
          </form>
        </div>

        {GITHUB_CONFIG.isPlaceholder && activeUsername === GITHUB_CONFIG.username && (
          <p className="mt-5 font-mono text-[11px] text-[#9D9B95]">
            Note: Displaying public demo handle <span className="text-[#C6FF00]">@{GITHUB_CONFIG.username}</span>. {GITHUB_CONFIG.profileNote}
          </p>
        )}

        {/* Profile Summary Strip */}
        {profile && (
          <div className="mt-6 grid grid-cols-1 items-center gap-6 border border-[#262626] bg-[#090909] p-5 md:grid-cols-12">
            <div className="flex items-center gap-4 md:col-span-6">
              {isSafeHttpUrl(profile.avatar_url) && (
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} GitHub avatar`}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 border border-[#262626] object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="font-display text-3xl font-black uppercase leading-none text-[#F5F3EE]">
                  {profile.name ?? profile.login}
                </p>
                <p className="mt-1 truncate font-mono text-xs text-[#9D9B95]">
                  @{profile.login}
                  {profile.location ? ` · ${profile.location}` : ''}
                  {usingCache ? ' · Cached' : ''}
                </p>
                {profile.bio && (
                  <p className="mt-1 text-xs text-[#C8C6BE]">{profile.bio}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#1E1E1E] pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <div>
                <p className="font-display text-3xl font-black text-[#C6FF00] tabular-nums">
                  {profile.public_repos}
                </p>
                <p className="font-mono text-[10px] uppercase text-[#929292]">Repos</p>
              </div>
              <div>
                <p className="font-display text-3xl font-black text-[#F5F3EE] tabular-nums">
                  {profile.followers}
                </p>
                <p className="font-mono text-[10px] uppercase text-[#929292]">Followers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-black text-[#FF4D00] tabular-nums">
                  {profile.following}
                </p>
                <p className="font-mono text-[10px] uppercase text-[#929292]">Following</p>
              </div>
            </div>

            <div className="flex md:col-span-2 md:justify-end">
              {isSafeHttpUrl(profile.html_url) && (
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#F5F3EE] px-4 py-2 font-mono text-xs uppercase text-[#F5F3EE] hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <Github size={14} aria-hidden="true" />
                  Profile
                </a>
              )}
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-xs">
            <Search
              size={14}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#929292]"
            />
            <label htmlFor="repo-search" className="sr-only">
              Search repositories
            </label>
            <input
              id="repo-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search repositories..."
              className="min-h-[40px] w-full border border-[#262626] bg-[#090909] py-2 pl-9 pr-3 font-mono text-xs text-[#F5F3EE] placeholder:text-[#6E6C66] focus:border-[#C6FF00] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="repo-lang" className="sr-only">
              Filter by language
            </label>
            <select
              id="repo-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="min-h-[40px] border border-[#262626] bg-[#090909] px-3 py-2 font-mono text-xs text-[#F5F3EE] focus:border-[#C6FF00] focus:outline-none"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  Language: {lang}
                </option>
              ))}
            </select>

            <label htmlFor="repo-sort" className="sr-only">
              Sort repositories
            </label>
            <select
              id="repo-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'updated' | 'stars')}
              className="min-h-[40px] border border-[#262626] bg-[#090909] px-3 py-2 font-mono text-xs text-[#F5F3EE] focus:border-[#C6FF00] focus:outline-none"
            >
              <option value="updated">Sort: Recently Updated</option>
              <option value="stars">Sort: Most Stars</option>
            </select>
          </div>
        </div>

        {/* Status Feedback */}
        {errorMsg && (
          <div
            role="status"
            className="mt-6 border border-[#FF4D00] bg-[#FF4D00]/10 p-4 font-mono text-xs text-[#F5F3EE]"
          >
            {errorMsg}
          </div>
        )}

        {loading && !profile && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 animate-pulse border border-[#262626] bg-[#0B0B0B] p-5"
              />
            ))}
          </div>
        )}

        {/* Repository Grid */}
        {!loading && visibleRepos.length === 0 && !errorMsg && (
          <p className="mt-8 border border-[#262626] bg-[#090909] p-8 text-center font-mono text-xs uppercase tracking-[0.1em] text-[#929292]">
            No public repositories match your current filter.
          </p>
        )}

        {visibleRepos.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleRepos.slice(0, 9).map((repo) => (
              <article
                key={repo.id}
                className="chaos-frame flex flex-col justify-between border border-[#262626] bg-[#090909] p-5 transition-colors hover:border-[#C6FF00]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#929292]">
                    <span className="text-[#C6FF00]">{repo.language ?? 'Text'}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums text-[#F5F3EE]">
                      <Star size={11} aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-black uppercase leading-none text-[#F5F3EE]">
                    {repo.name}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#C8C6BE]">
                    {repo.description ?? 'No description provided on GitHub.'}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1E1E1E] pt-3 font-mono text-[10px] uppercase text-[#929292]">
                  <span className="tabular-nums">
                    Updated {new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                  {isSafeHttpUrl(repo.html_url) && (
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F5F3EE] hover:text-[#C6FF00]"
                    >
                      Repo
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
