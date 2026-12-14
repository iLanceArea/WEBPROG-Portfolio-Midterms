import { useCallback, useEffect, useState } from "react";

// Bonus: live data from the public GitHub API with loading + error states.
export default function useGithubRepos(username, limit = 6) {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(
            res.status === 403 ? "GitHub rate limit reached. Try again later." : `GitHub responded with ${res.status}.`
          );
        }
        const data = await res.json();
        setRepos(data.filter((r) => !r.fork).slice(0, limit));
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Something went wrong.");
        setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, [username, limit, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { repos, status, error, retry };
}
