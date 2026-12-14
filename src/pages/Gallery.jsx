import { useCallback, useEffect, useState } from "react";
import { photos } from "../data/profile";
import Modal from "../components/Modal";
import SectionHeading from "../components/SectionHeading";

const url = (src) => `${import.meta.env.BASE_URL}${src}`;

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Behind the code" title="Gallery">
        A few snapshots from school and life outside the editor. Tap a photo to enlarge.
      </SectionHeading>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setSelected(photo)}
              className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <img
                src={url(photo.src)}
                alt={photo.caption}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="block p-4 text-sm">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <Modal isOpen={!!selected} onClose={close} title="Gallery">
        {selected && (
          <figure>
            <img src={url(selected.src)} alt={selected.caption} className="max-h-[65vh] w-full rounded-xl object-contain" />
            <figcaption className="mt-3 text-sm">{selected.caption}</figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
