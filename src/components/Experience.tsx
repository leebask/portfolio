import { Award, GraduationCap } from "lucide-react";
import { education, experience } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-28 md:px-8">
      <SectionHeading
        index="02"
        label="Kinh nghiệm"
        title="Hành trình làm nghề."
      />
      <ol className="border-t border-line">
        {experience.map((e) => (
          <Reveal key={e.company + e.period}>
            <li className="grid gap-6 border-b border-line py-10 md:grid-cols-[1fr_1.4fr] lg:grid-cols-[180px_1fr_1.4fr]">
              <p className="font-mono text-sm text-mute md:col-span-2 lg:col-span-1">{e.period}</p>
              <div>
                <h3 className="text-2xl font-semibold">{e.role}</h3>
                <p className="mt-1 font-serif text-lg italic text-mute">
                  {e.company}
                </p>
                {e.badges.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {e.badges.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-1.5 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-xs text-signal"
                    >
                      <Award className="size-3.5" /> {b}
                    </li>
                  ))}
                </ul>
                )}
              </div>
              <ul className="space-y-3 text-paper/80">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-signal" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
        <Reveal>
          <li className="grid gap-6 border-b border-line py-10 md:grid-cols-[1fr_1.4fr] lg:grid-cols-[180px_1fr_1.4fr]">
            <p className="font-mono text-sm text-mute md:col-span-2 lg:col-span-1">{education.period}</p>
            <div>
              <h3 className="flex items-center gap-2 text-2xl font-semibold">
                <GraduationCap className="size-6 text-signal" />
                Học vấn
              </h3>
              <p className="mt-1 font-serif text-lg italic text-mute">
                {education.school}
              </p>
            </div>
            <p className="leading-relaxed text-paper/80">{education.degree}</p>
          </li>
        </Reveal>
      </ol>
    </section>
  );
}
