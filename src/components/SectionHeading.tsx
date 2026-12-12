import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
}) {
  return (
    <Reveal className="mb-14 grid gap-6 lg:grid-cols-[180px_1fr] lg:items-end">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
        <span className="text-signal">{index}</span> / {label}
      </p>
      <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
