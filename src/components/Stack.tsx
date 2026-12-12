import { stack } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-5 py-28 md:px-8">
      <SectionHeading
        index="04"
        label="Kỹ năng"
        title={
          <>
            Từ cảm biến{" "}
            <span className="font-serif font-normal italic text-mute">tới</span>{" "}
            màn hình.
          </>
        }
      />
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {stack.map((g, i) => (
          <Reveal
            key={g.title}
            delay={i * 0.06}
            className="group bg-ink p-7 transition-colors hover:bg-ink-2 md:p-9"
          >
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-semibold">{g.title}</h3>
              <span className="font-mono text-xs text-mute">
                {String(g.items.length).padStart(2, "0")}
              </span>
            </div>
            <p className="mb-6 text-sm text-mute">{g.note}</p>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line px-3 py-1 text-sm text-paper/85 transition-colors group-hover:border-paper/15"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
