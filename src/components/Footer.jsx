import { socials } from "../data/profile";

export default function Footer({ name, school }) {
  return (
    <footer className="border-t border-slate-200 px-4 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm sm:flex-row">
        <p>
          <strong className="text-slate-900 dark:text-white">{name}</strong> • {school}
        </p>
        <ul className="flex gap-5">
          {socials
            .filter((s) => s.url)
            .map(({ id, label, url }) => (
              <li key={id}>
                <a href={url} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {label}
                </a>
              </li>
            ))}
        </ul>
        <p>© {new Date().getFullYear()} • Built with React, Vite &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
