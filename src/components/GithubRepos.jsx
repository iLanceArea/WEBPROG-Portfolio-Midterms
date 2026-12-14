import { profile } from "../data/profile";
import useGithubRepos from "../hooks/useGithubRepos";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ExternalIcon, StarIcon } from "./Icons";

function RepoCard({ repo }) {
  const { name, description, html_url, language, stargazers_count } = repo;
  return (
    <a
      href={html_url}
      target="_blank"
      rel="noreferrer"
      className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="truncate font-bold text-slate-900 dark:text-white">{name}</h3>
        <ExternalIcon width={16} height={16} className="shrink-0 text-slate-400" />
      </div>
      <p className="mt-2 line-clamp-2 flex-1 text-sm">{description || "No description provided."}</p>
      <div className="mt-4 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
        {language && <span>● {language}</span>}
        <span className="inline-flex items-center gap-1">
          <StarIcon width={14} height={14} /> {stargazers_count}
        </span>
      </div>
    </a>
  );
}

function RepoSkeleton() {
  return <div className="h-32 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />;
}

export default function GithubRepos() {
  const { repos, status, error, retry } = useGithubRepos(profile.githubUser);

  return (
    <Section id="github" className="bg-slate-50 dark:bg-slate-900/40">
      <SectionHeading eyebrow="Live from GitHub" title="Latest Repositories">
        Pulled in real time from the public GitHub API.
      </SectionHeading>

      {status === "loading" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading repositories">
          {[1, 2, 3].map((n) => (
            <RepoSkeleton key={n} />
          ))}
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-500/30 dark:bg-red-500/10">
          <p className="font-semibold text-red-700 dark:text-red-300">Couldn't load repositories.</p>
          <p className="mt-1 text-sm text-red-600 dark:text-red-300/80">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
          >
            Try again
          </button>
        </div>
      )}

      {status === "success" &&
        (repos.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        ) : (
          <p>No public repositories yet.</p>
        ))}
    </Section>
  );
}
