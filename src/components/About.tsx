import { about } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 md:px-8">
      <SectionHeading
        index="01"
        label="Giới thiệu"
        title={
          <>
            Nghĩ như người vận hành,{" "}
            <span className="font-serif font-normal italic text-mute">
              code như người làm sản phẩm.
            </span>
          </>
        }
      />

      <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed text-paper/85">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-pretty">{p}</p>
            </Reveal>
          ))}
        </div>
        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl border border-line bg-line">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-ink p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-serif text-5xl text-signal">
                  {s.value}
                </span>
                <span className="mt-2 block text-sm leading-snug text-mute">
                  {s.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
