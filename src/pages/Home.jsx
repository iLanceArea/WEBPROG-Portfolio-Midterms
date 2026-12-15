import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Certificates from "../components/Certificates";
import Skills from "../components/Skills";
import Achievements from "../components/Achievements";
import GithubRepos from "../components/GithubRepos";
import Contact from "../components/Contact";

export default function Home({ name }) {
  const { state } = useLocation();

  // Arrived from another page (e.g. Gallery) via a nav link? Scroll to that section.
  useEffect(() => {
    if (state?.scrollTo) {
      document.getElementById(state.scrollTo)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [state]);

  return (
    <>
      <Hero name={name} />
      <About />
      <Experience />
      <Projects />
      <Certificates />
      <Skills />
      <Achievements />
      <GithubRepos />
      <Contact />
    </>
  );
}
