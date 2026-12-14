import { HashRouter, Link, Route, Routes } from "react-router-dom";
import { profile } from "./data/profile";
import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";

function NotFound() {
  return (
    <div className="px-4 py-32 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">Page not found</h1>
      <Link to="/" className="mt-6 inline-block font-semibold text-indigo-600 dark:text-indigo-400">
        ← Back home
      </Link>
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    // HashRouter: client-side routes that never 404 on GitHub Pages
    <HashRouter>
      <Navbar name={profile.name} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Home name={profile.name} />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer name={profile.name} school={profile.school} />
    </HashRouter>
  );
}
