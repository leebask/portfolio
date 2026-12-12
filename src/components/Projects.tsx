import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { projects, type Project } from "../data/profile";
import { cn } from "../lib/cn";
import { SectionHeading } from "./SectionHeading";

const filters = [
  "Tất cả",
  "Monitoring",
  "Realtime",
  "Finance",
  "IoT",
  "Identity",
  "Product",
  "Freelance",
] as const;
type Filter = (typeof filters)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Tất cả");
  const list =
    filter === "Tất cả"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-28 md:px-8">
      <SectionHeading
        index="03"
        label="Dự án"
        title={
          <>
            Những thứ mình đã dựng{" "}
            <span className="font-serif font-normal italic text-mute">
              và vẫn đang chạy.
            </span>
          </>
        }
      />

      <LayoutGroup>
        <div role="tablist" className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm transition-colors",
                filter === f ? "text-ink" : "text-mute hover:text-paper",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-signal"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} total={list.length} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </section>
  );
}

function ProjectCard({
  project: p,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  // thẻ đầu chiếm cả hàng; nếu còn lẻ thì thẻ cuối cũng chiếm cả hàng
  const wide = index === 0 || (index === total - 1 && total % 2 === 0);
  const Wrapper = p.link ? "a" : "div";
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 4) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(wide && "md:col-span-2")}
    >
      <Wrapper
        {...(p.link
          ? { href: p.link, target: "_blank", rel: "noreferrer" }
          : {})}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2/60 p-7 transition-colors hover:border-paper/20 md:p-8"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-signal/0 blur-3xl transition-colors duration-500 group-hover:bg-signal/10" />

        <div className="mb-5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          <span>{p.category}</span>
          {p.link ? (
            <ArrowUpRight className="size-5 text-paper transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          ) : (
            <span className="normal-case tracking-normal text-mute/60">
              {p.category === "Freelance" ? "khách hàng" : "nội bộ"}
            </span>
          )}
        </div>

        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {p.title}
        </h3>
        <p className="mt-1 font-serif text-lg italic text-mute">{p.kicker}</p>
        <p className="mt-5 text-pretty leading-relaxed text-paper/80">
          {p.summary}
        </p>

        {p.highlights.length > 0 && (
        <ul className="mt-5 space-y-2 text-sm text-paper/70">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-signal" />
              {h}
            </li>
          ))}
        </ul>
        )}

        {p.stack.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-7">
          {p.stack.map((s) => (
            <li
              key={s}
              className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-mute"
            >
              {s}
            </li>
          ))}
        </ul>
        )}
      </Wrapper>
    </motion.li>
  );
}
