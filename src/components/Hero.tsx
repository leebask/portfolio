import { useLenis } from "lenis/react";
import { ArrowDownRight, Download, Heart, Mail, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import portrait from "../assets/images/portrait.jpg";
import { profile } from "../data/profile";
import { SocialIcon } from "./SocialIcon";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 80]);
  const nameParts = profile.name.split(" ");

  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-32 md:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-signal/[0.07] blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 [&>*]:min-w-0">
        {/* Text */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 flex flex-wrap items-center gap-3 font-mono text-xs text-mute"
          >
            {profile.status && (
              <span className="flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-signal">
                <span className="size-1.5 rounded-full bg-signal" />
                {profile.status}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {profile.location}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-2xl italic text-mute md:text-3xl"
          >
            Xin chào, mình là
          </motion.p>

          <h1 className="mt-2 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            {nameParts.map((w, i) => {
              const last = i === nameParts.length - 1;
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: "0.35em", filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease }}
                  className="inline-block whitespace-nowrap"
                >
                  {w}
                  {last ? (
                    <span className="text-signal">.</span>
                  ) : (
                    "\u00a0"
                  )}
                </motion.span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-6 text-2xl font-medium tracking-tight md:text-3xl"
          >
            {profile.role}{" "}
            <span className="font-serif font-normal italic text-mute">
              · Java · Go · React
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-mute"
          >
            {profile.headline}.{" "}
            <span className="text-paper/80">{profile.intro}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => lenis?.scrollTo("#work", { offset: -72 })}
              className="group flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Xem dự án
              <ArrowDownRight className="size-4 transition-transform group-hover:rotate-[-45deg]" />
            </button>
            <button
              onClick={() => lenis?.scrollTo("#contact", { offset: -72 })}
              className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-paper/40"
            >
              Liên hệ
            </button>
            {profile.cv && (
              <a
                href={profile.cv}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full px-4 py-3 font-medium text-mute transition-colors hover:text-paper"
              >
                <Download className="size-4" /> CV
              </a>
            )}
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease }}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                title={profile.email}
                className="grid size-11 place-items-center rounded-full border border-line text-mute transition-all hover:-translate-y-0.5 hover:border-signal hover:bg-signal hover:text-ink hover:[--icon-inner:var(--color-signal)]"
              >
                <Mail className="size-5" />
              </a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={"stat" in s && s.stat ? `${s.label} · ${s.stat}` : s.label}
                  className="grid size-11 place-items-center rounded-full border border-line text-mute transition-all hover:-translate-y-0.5 hover:border-signal hover:bg-signal hover:text-ink hover:[--icon-inner:var(--color-signal)]"
                >
                  <SocialIcon label={s.label} className="size-5" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.love.href}
                target="_blank"
                rel="noreferrer"
                aria-label={profile.love.label}
                title={profile.love.label}
                className="grid size-11 place-items-center rounded-full border border-alert/40 text-alert transition-all hover:-translate-y-0.5 hover:bg-alert hover:text-ink"
              >
                <Heart className="size-5 animate-heartbeat fill-current" />
              </a>
            </li>
          </motion.ul>
        </div>

        {/* Portrait */}
        <motion.figure
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="relative order-1 mx-auto w-full max-w-[300px] sm:max-w-sm lg:order-2 lg:max-w-none"
        >
          <div className="relative aspect-square overflow-hidden rounded-3xl sm:aspect-[4/5] border border-line bg-ink-2 shadow-2xl shadow-black/50">
            <motion.img
              src={portrait}
              alt={`Ảnh chân dung ${profile.name}`}
              style={{ y: imgY }}
              className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover object-[50%_35%]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
              <p className="whitespace-nowrap font-serif text-lg italic text-paper/80">
                a.k.a. {profile.alias}
              </p>
              <p className="hidden whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60 sm:block">
                MWG · since 2022
              </p>
            </figcaption>
          </div>
          <span className="absolute -left-3 top-6 rotate-[-4deg] rounded-full bg-signal px-3 py-1 font-mono text-[11px] text-ink shadow-lg">
            @{profile.alias.toLowerCase()}
          </span>
        </motion.figure>
      </div>
    </section>
  );
}
