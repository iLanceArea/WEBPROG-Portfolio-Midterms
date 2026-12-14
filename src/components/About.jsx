import { about, profile } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="Who I am" title="About Me" />
      <Reveal>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4 text-lg leading-relaxed md:col-span-2">
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">Quick facts</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>🎓 {profile.school}</li>
              <li>💻 Front-end &amp; web development</li>
              <li>🌐 Aspiring Network Engineer</li>
            </ul>
          </aside>
        </div>
      </Reveal>
    </Section>
  );
}
