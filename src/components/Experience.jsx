import { journey } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function JourneyItem({ item, index }) {
  return (
    <article className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{item.org}</h3>
      <p className="font-medium">{item.role}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">{item.period}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  return (
    <Section id="experience" className="bg-slate-50 dark:bg-slate-900/40">
      <SectionHeading eyebrow="Where I've been" title="Experience & Education" />
      <div className="grid gap-6 md:grid-cols-2">
        {journey.map((item, i) => (
          <Reveal key={item.id}>
            <JourneyItem item={item} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
