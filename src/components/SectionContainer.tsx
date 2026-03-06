export default function SectionContainer({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-24 md:py-28 ${className}`}>
      {children}
    </section>
  );
}
