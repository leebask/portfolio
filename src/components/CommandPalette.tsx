import { useLenis } from "lenis/react";
import { ArrowRight, Hash, Heart, Link2, Mail, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { profile, projects, sections } from "../data/profile";
import { cn } from "../lib/cn";

type Item = {
  id: string;
  group: string;
  label: string;
  icon: typeof Hash;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>{open && <Palette onClose={onClose} />}</AnimatePresence>
  );
}

// Mount mới mỗi lần mở → state (query, active) tự reset, không cần effect
function Palette({ onClose }: { onClose: () => void }) {
  const lenis = useLenis();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => lenis?.scrollTo(`#${id}`, { offset: -72 });
    return [
      ...sections.map((s) => ({
        id: s.id,
        group: "Đi tới",
        label: s.label,
        icon: Hash,
        run: go(s.id),
      })),
      ...projects.map((p) => ({
        id: p.slug,
        group: "Dự án",
        label: p.title,
        icon: p.link ? Link2 : ArrowRight,
        run: p.link ? () => window.open(p.link, "_blank") : go("work"),
      })),
      {
        id: "mail",
        group: "Liên hệ",
        label: `Gửi mail: ${profile.email}`,
        icon: Mail,
        run: () => (location.href = `mailto:${profile.email}`),
      },
      ...profile.socials.map((s) => ({
        id: s.label,
        group: "Liên hệ",
        label: s.label,
        icon: Link2,
        run: () => window.open(s.href, "_blank"),
      })),
      {
        id: "love",
        group: "Liên hệ",
        label: profile.love.label,
        icon: Heart,
        run: () => window.open(profile.love.href, "_blank"),
      },
    ];
  }, [lenis]);

  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(q.toLowerCase()),
  );

  const run = (item?: Item) => {
    if (!item) return;
    onClose();
    item.run();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") run(filtered[active]);
    else if (e.key === "Escape") onClose();
  };

  let lastGroup = "";

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      data-lenis-prevent
    >
      <motion.div
        role="dialog"
        aria-modal
        aria-label="Bảng lệnh"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 text-mute" />
          <input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKey}
            placeholder="Tìm section, dự án, liên hệ…"
            className="h-14 flex-1 bg-transparent outline-none placeholder:text-mute/70"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-mute">
            ESC
          </kbd>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-mute">
              Không tìm thấy gì.
            </li>
          )}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            const Icon = item.icon;
            return (
              <li key={item.group + item.id}>
                {header && (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute/70">
                    {header}
                  </p>
                )}
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(item)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm",
                    i === active ? "bg-signal text-ink" : "text-paper/85",
                  )}
                >
                  <Icon className="size-4 opacity-70" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.div>
  );
}
