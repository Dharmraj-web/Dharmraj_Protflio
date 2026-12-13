import { useEffect, useState } from 'react';
import { Github } from 'lucide-react';
import { LINKS } from '../data/resumeData';

const CACHE_KEY = 'github-pulse-Dharmraj-web';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function readCachedRepoCount() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.public_repos === 'number' &&
      typeof parsed?.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS
    ) {
      return parsed.public_repos;
    }
  } catch {
    return null;
  }
  return null;
}

export default function GitHubPulse() {
  const [publicRepos, setPublicRepos] = useState(readCachedRepoCount);

  useEffect(() => {
    if (publicRepos !== null) return undefined;

    const controller = new AbortController();

    fetch('https://api.github.com/users/Dharmraj-web', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.public_repos === 'number') {
          setPublicRepos(data.public_repos);
          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                public_repos: data.public_repos,
                fetchedAt: Date.now(),
              })
            );
          } catch {
            // Ignore sessionStorage quota/private mode errors
          }
        }
      })
      .catch(() => {
        // Fail silently when offline or rate-limited
      });

    return () => controller.abort();
  }, [publicRepos]);

  if (publicRepos === null) return null;

  return (
    <a
      href={LINKS.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`GitHub profile — ${publicRepos} public repositories`}
      className="liquid-pill liquid-glass-hover rounded-full px-3 py-1.5 inline-flex items-center gap-2 font-mono text-xs text-slate-200 hover:text-cyan-200"
    >
      <Github className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
      <span>GitHub • {publicRepos} Public Repos</span>
    </a>
  );
}
