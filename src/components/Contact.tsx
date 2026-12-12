import { ArrowUpRight, Check, Copy, Heart, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./SocialIcon";

const YEAR = new Date().getFullYear();

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[900px] -translate-x-1/2 translate-y-1/2 rounded-full bg-signal/[0.08] blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-32 md:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
            <span className="text-signal">05</span> / Liên hệ
          </p>
          <h2 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight md:text-8xl">
            Có bài toán khó?{" "}
            <span className="font-serif font-normal italic text-signal">
              Nói mình nghe.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal
            delay={0.1}
            className="group relative overflow-hidden rounded-3xl border border-signal/30 bg-signal/[0.06] p-6 md:p-8 col-span-full"
          >
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
                  <Mail className="size-4" /> Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-3 block break-all text-2xl font-semibold tracking-tight transition-colors hover:text-signal sm:text-4xl md:text-5xl"
                >
                  {profile.email}
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
                >
                  Gửi mail <ArrowUpRight className="size-4" />
                </a>
                <button
                  onClick={copy}
                  className="flex items-center gap-2 rounded-full border border-line bg-ink px-5 py-3 text-sm transition-colors hover:border-paper/40"
                >
                  {copied ? (
                    <Check className="size-4 text-signal" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                  {copied ? "Đã copy" : "Copy"}
                </button>
                {profile.cv && (
                  <a
                    href={profile.cv}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-ink px-5 py-3 text-sm hover:border-paper/40"
                  >
                    Tải CV
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          {profile.socials.map((s, i) => (
            <Reveal key={s.label} delay={0.15 + i * 0.06}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-center gap-4 rounded-3xl border border-line bg-ink-2/60 p-5 transition-all hover:-translate-y-1 hover:border-signal/50 hover:bg-ink-2 md:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/[0.05] text-paper transition-colors group-hover:bg-signal group-hover:text-ink group-hover:[--icon-inner:var(--color-signal)]">
                  <SocialIcon label={s.label} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-lg font-semibold">{s.label}</span>
                    {"stat" in s && s.stat && (
                      <span className="rounded-full bg-signal/15 px-2 py-0.5 font-mono text-[11px] text-signal">
                        {s.stat}
                      </span>
                    )}
                  </span>
                  <span className="block truncate font-mono text-xs text-mute">
                    {s.handle}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.35} className="col-span-full">
            <a
              href={profile.love.href}
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-alert/30 bg-alert/[0.07] p-5 transition-all hover:-translate-y-1 hover:border-alert/60 hover:bg-alert/[0.12] md:p-6"
            >
              <span className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-alert/20 blur-3xl transition-opacity group-hover:opacity-100 md:opacity-60" />
              <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-alert/15">
                <Heart className="size-6 animate-heartbeat fill-alert text-alert" />
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-alert/80">
                  Ngoài code
                </span>
                <span className="mt-1 block font-serif text-xl italic sm:text-2xl">
                  {profile.love.label}
                </span>
                <span className="block truncate font-mono text-xs text-mute">
                  {profile.love.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </span>
              </span>
              <ArrowUpRight className="relative size-5 shrink-0 text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-alert" />
            </a>
          </Reveal>
        </div>

        <Reveal
          delay={0.2}
          className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8 text-sm text-mute"
        >
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs">Made with ❤ in Sài Gòn</p>
            <p className="font-mono text-xs">
              © {YEAR} {profile.name}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
