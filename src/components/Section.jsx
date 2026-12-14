export default function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 py-20 sm:px-6 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}
