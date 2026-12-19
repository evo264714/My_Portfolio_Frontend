import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiCheck,
  FiMic,
  FiEdit3,
  FiBookOpen,
  FiHeadphones,
  FiMail,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import portrait from "../assets/mehedi-portrait.webp";
import Reveal from "../components/Reveal";
import PlanSwitch from "../components/PlanSwitch";
import BookingForm from "../components/BookingForm";
import {
  CONTACT,
  TRAINER,
  ONE_TO_ONE,
  COURSE,
  SKILL_COLORS,
  formatTaka,
  waLink,
} from "../Data/pte";

const SKILL_ICONS = {
  Speaking: FiMic,
  Writing: FiEdit3,
  Reading: FiBookOpen,
  Listening: FiHeadphones,
};

const WEEKDAYS = ["Sunday", "Tuesday", "Thursday"];
const WEEKDAYS_SHORT = ["Sun", "Tue", "Thu"];

const stagger = (n) => ({ animationDelay: `${n * 0.12}s` });

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────────────────── Hero ───────────────────────── */

function ScoreRing({ score, max }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOn(true), 200);
    return () => clearTimeout(t);
  }, []);

  const R = 90;
  const C = 2 * Math.PI * R;
  const pct = score / max;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem]">
      <div
        className="hero-glow pointer-events-none absolute -inset-10 -z-10"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke="var(--line)"
          strokeWidth="5"
        />
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={on ? C * (1 - pct) : C}
          style={{
            transition: "stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1)",
            filter: "drop-shadow(0 0 6px var(--accent))",
          }}
        />
      </svg>

      {/* Portrait */}
      <div
        className="absolute inset-[9%] overflow-hidden rounded-full border border-line"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in srgb, var(--accent) 25%, var(--ink-800)), var(--ink-800))",
        }}
      >
        <img
          src={portrait}
          alt={`Portrait of ${TRAINER.name}`}
          width="800"
          height="1000"
          decoding="async"
          className="h-full w-full object-cover object-[50%_8%]"
        />
      </div>

      {/* Score badge */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-accent/40 bg-ink-900 px-5 py-2 text-center shadow-xl">
        <p className="font-display text-2xl font-bold leading-none text-fg">
          {score}
          <span className="text-base text-muted">/{max}</span>
        </p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-accent">
          PTE Academic
        </p>
      </div>

      {/* Floating skill chips */}
      <SkillChip skill="Speaking" className="float -left-2 top-[14%]" />
      <SkillChip skill="Writing" className="float-slow -right-2 top-[22%]" />
      <SkillChip skill="Reading" className="float-slow -left-4 bottom-[24%]" />
      <SkillChip skill="Listening" className="float -right-3 bottom-[14%]" />
    </div>
  );
}

function SkillChip({ skill, className = "" }) {
  const Icon = SKILL_ICONS[skill];
  return (
    <div className={`absolute ${className}`} aria-hidden="true">
      <div className="inline-flex items-center gap-2 rounded-xl border border-line bg-ink-900/90 px-3 py-2 text-xs font-semibold text-fg shadow-xl backdrop-blur">
        <Icon style={{ color: SKILL_COLORS[skill] }} />
        {skill}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-x-clip">
      <div
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p
            className="hero-in inline-flex items-center gap-2 rounded-full border border-line bg-ink-900 px-3.5 py-1.5 text-sm text-muted"
            style={stagger(0)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {TRAINER.title}
          </p>

          <h1
            className="hero-in mt-6 font-display text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
            style={stagger(1)}
          >
            Stop guessing why your PTE score is{" "}
            <span className="relative inline-block text-accent">
              stuck.
              <svg
                className="squiggle absolute -bottom-2 left-0 h-3 w-full"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C 30 1, 50 13, 80 6 S 130 1, 160 7 S 190 9, 198 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="hero-in mt-7 max-w-xl text-lg leading-relaxed text-muted"
            style={stagger(2)}
          >
            Get focused, personal coaching built around your weak question
            types, or join a structured {COURSE.classes}-class course with ALFA
            portal tracking and personal mock test feedback.
          </p>

          <div
            className="hero-in mt-9 flex flex-col gap-3 sm:flex-row"
            style={stagger(3)}
          >
            <a
              href="#plans"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-on-accent transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_12px_28px_-12px_var(--accent)] motion-safe:hover:-translate-y-0.5"
            >
              Choose your path
              <FiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href={waLink("one")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-6 py-3 font-semibold text-fg transition-all duration-300 hover:border-accent/50 hover:bg-ink-800 motion-safe:hover:-translate-y-0.5"
            >
              <FaWhatsapp aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>

          <ul
            className="hero-in mt-10 space-y-3 text-sm text-muted"
            style={stagger(4)}
          >
            {[
              "Every mock test evaluated by me personally",
              "ALFA portal performance tracking in the course",
              "1-to-1 sessions built around your weak areas",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <FiCheck className="shrink-0 text-accent" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-in" style={stagger(2)}>
          <ScoreRing score={TRAINER.score} max={TRAINER.maxScore} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Plans ───────────────────────── */

function TicketCard({ data, selected, onSelect, onBook }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    if (reduceMotion()) return;
    const rx = (y / r.height - 0.5) * -5;
    const ry = (x / r.width - 0.5) * 5;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const onLeave = (e) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <article
      onClick={onSelect}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative cursor-pointer rounded-2xl border bg-ink-900 transition-[transform,border-color,box-shadow] duration-200 ease-out ${
        selected
          ? "border-accent shadow-[0_24px_60px_-30px_var(--accent)]"
          : "border-line hover:border-accent/40"
      }`}
    >
      {/* Cursor spotlight */}
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Top */}
      <div className="relative p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
            {data.badge}
          </span>
          {selected && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
              <FiCheck aria-hidden="true" /> Selected
            </span>
          )}
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold text-fg">
          {data.title}
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{data.tagline}</p>

        <ul className="mt-5 space-y-2.5">
          {data.perks.map((p) => (
            <li key={p.title} className="flex items-center gap-3 text-sm text-fg">
              <FiCheck className="shrink-0 text-accent" aria-hidden="true" />
              {p.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Perforation */}
      <div className="relative" aria-hidden="true">
        <div className="border-t-2 border-dashed border-line" />
        <span className="notch notch-l" />
        <span className="notch notch-r" />
      </div>

      {/* Stub */}
      <div className="relative flex flex-wrap items-end justify-between gap-5 p-7">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-subtle">
            {data.feeLabel}
          </p>
          <p className="mt-1 flex items-baseline gap-2 font-display">
            {data.oldFee && (
              <span className="text-lg text-subtle line-through">
                {formatTaka(data.oldFee)}
              </span>
            )}
            <span className="text-4xl font-bold text-fg">
              {formatTaka(data.fee)}
            </span>
            <span className="text-sm text-muted">taka</span>
          </p>
          <p className="mt-1 text-sm text-muted">{data.unit}</p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onBook();
          }}
          className={`inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-all duration-300 motion-safe:hover:-translate-y-0.5 ${
            selected
              ? "bg-accent text-on-accent hover:bg-accent/90 hover:shadow-[0_10px_24px_-10px_var(--accent)]"
              : "border border-line text-fg hover:border-accent/50 hover:bg-ink-800"
          }`}
        >
          Book this
          <FiArrowRight aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/* ───────────────────────── Details ───────────────────────── */

function Perks({ items }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((p, i) => (
        <li
          key={p.title}
          className="skill-in group relative overflow-hidden rounded-xl border border-line bg-ink-900 p-6 transition-all duration-300 hover:border-accent/40 motion-safe:hover:-translate-y-1"
          style={{ animationDelay: `${i * 90}ms` }}
        >
          <h4 className="font-display text-lg font-semibold text-fg">
            {p.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
          <span
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:hidden"
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  );
}

function OneToOneDetails() {
  return (
    <div className="space-y-14">
      <Perks items={ONE_TO_ONE.perks} />

      <div>
        <h3 className="font-display text-2xl font-bold text-fg">
          Pick the tasks that hold your score back
        </h3>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {ONE_TO_ONE.tasks.map((task, i) => (
            <li
              key={task}
              className="skill-in rounded-full border border-line bg-ink-900 px-4 py-2 text-sm font-medium text-muted transition-all duration-300 hover:border-accent/50 hover:text-fg motion-safe:hover:-translate-y-0.5"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {task}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-2xl font-bold text-fg">
          Simple and focused
        </h3>
        <ol className="mt-6 space-y-4">
          {ONE_TO_ONE.steps.map((s, i) => (
            <li
              key={s}
              className="group flex items-center gap-5 rounded-xl border border-line bg-ink-900 p-5 transition-all duration-300 hover:border-accent/40 motion-safe:hover:translate-x-1"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-800 font-display text-lg font-bold text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                {i + 1}
              </span>
              <p className="text-fg">{s}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function CourseCalendar() {
  const [sel, setSel] = useState(1);
  const d = COURSE.days[sel - 1];
  const week = Math.ceil(sel / 3);
  const weekday = WEEKDAYS[(sel - 1) % 3];
  const color = SKILL_COLORS[d.skill];
  const Icon = SKILL_ICONS[d.skill];

  return (
    <div>
      <div className="mb-6">
        <h3 className="font-display text-2xl font-bold text-fg">Class by class</h3>
        <p className="mt-2 text-muted">
          {COURSE.schedule} · {COURSE.time}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Calendar */}
        <div className="rounded-2xl border border-line bg-ink-900 p-5 sm:p-7">
          <div className="mb-3 grid grid-cols-[3.5rem_repeat(3,1fr)] gap-2 text-xs font-semibold uppercase tracking-wider text-subtle sm:grid-cols-[5rem_repeat(3,1fr)]">
            <span />
            {WEEKDAYS_SHORT.map((w) => (
              <span key={w} className="text-center">
                {w}
              </span>
            ))}
          </div>

          {Array.from({ length: COURSE.weeks }).map((_, w) => (
            <div
              key={w}
              className="mb-2 grid grid-cols-[3.5rem_repeat(3,1fr)] items-stretch gap-2 sm:grid-cols-[5rem_repeat(3,1fr)]"
            >
              <span className="flex items-center text-xs font-medium text-muted">
                Week {w + 1}
              </span>
              {[0, 1, 2].map((c) => {
                const n = w * 3 + c + 1;
                const day = COURSE.days[n - 1];
                const active = sel === n;
                const col = SKILL_COLORS[day.skill];
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSel(n)}
                    onMouseEnter={() => setSel(n)}
                    onFocus={() => setSel(n)}
                    aria-pressed={active}
                    aria-label={`Day ${n}: ${day.topic}`}
                    style={{ "--c": col }}
                    className={`rounded-xl border px-2 py-3 text-center transition-all duration-300 sm:py-4 ${
                      active
                        ? "border-[var(--c)] bg-[color-mix(in_srgb,var(--c)_14%,var(--ink-900))] shadow-[0_12px_28px_-14px_var(--c)] motion-safe:-translate-y-0.5"
                        : "border-line bg-ink-800/50 hover:border-[var(--c)]"
                    }`}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-subtle">
                      Day
                    </span>
                    <span className="block font-display text-xl font-bold text-fg sm:text-2xl">
                      {n}
                    </span>
                    <span
                      className="mx-auto mt-1.5 block h-1.5 w-1.5 rounded-full"
                      style={{ background: col }}
                    />
                  </button>
                );
              })}
            </div>
          ))}

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-xs text-muted">
            {Object.entries(SKILL_COLORS).map(([name, col]) => (
              <li key={name} className="inline-flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: col }}
                  aria-hidden="true"
                />
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* Selected day */}
        <div
          key={sel}
          className="fade-up relative min-h-[16rem] overflow-hidden rounded-2xl border border-line bg-ink-900 p-7"
          aria-live="polite"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl"
            style={{ background: color }}
            aria-hidden="true"
          />
          <p className="relative font-display text-7xl font-bold leading-none text-outline">
            {String(sel).padStart(2, "0")}
          </p>
          <span
            className="relative mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
            style={{
              color,
              borderColor: `color-mix(in srgb, ${color} 40%, transparent)`,
              background: `color-mix(in srgb, ${color} 10%, transparent)`,
            }}
          >
            <Icon aria-hidden="true" />
            {d.skill}
          </span>
          <p className="relative mt-4 font-display text-xl font-semibold leading-snug text-fg">
            {d.topic}
          </p>
          <p className="relative mt-4 text-sm text-muted">
            Week {week} · {weekday} · {COURSE.time}
          </p>
        </div>
      </div>
    </div>
  );
}

function CourseDetails() {
  return (
    <div className="space-y-16">
      <Perks items={COURSE.perks} />

      <CourseCalendar />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Personal support */}
        <div
          className="relative overflow-hidden rounded-2xl border border-accent/30 p-8"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--accent) 20%, var(--ink-900)), var(--ink-900))",
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
            Personal support
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold text-fg">
            {COURSE.support.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">
            Throughout the course, your performance on the{" "}
            <strong className="text-fg">ALFA portal</strong> is monitored and
            you are told clearly where you are going wrong. Every mock test you
            take is{" "}
            <strong className="text-fg">evaluated by me personally</strong>, and
            you get up to{" "}
            <strong className="text-fg">5 counselling sessions</strong> as mock
            test improvement sessions.
          </p>
        </div>

        {/* Test structure */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
            Test structure
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-fg">
            PTE Academic at a glance
          </h3>
          <ul className="mt-5 space-y-3">
            {COURSE.structure.map((s) => (
              <li
                key={s.part}
                className="rounded-xl border border-line border-l-accent bg-ink-900 p-5 transition-colors duration-300 [border-left-width:3px] hover:border-accent/40 hover:border-l-accent"
              >
                <p className="font-semibold text-fg">
                  {s.part}{" "}
                  <span className="text-sm font-normal text-accent">
                    · {s.time}
                  </span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.tasks}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Booking summary ───────────────────────── */

function BookingStub({ plan }) {
  const data = plan === "one" ? ONE_TO_ONE : COURSE;

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="relative rounded-2xl border border-line bg-ink-900">
        <div className="p-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
            Your selection
          </p>
          <h3
            key={plan}
            className="fade-up mt-3 font-display text-2xl font-bold text-fg"
          >
            {data.title}
          </h3>
          <ul className="mt-5 space-y-2.5">
            {data.perks.map((p) => (
              <li key={p.title} className="flex items-center gap-3 text-sm text-muted">
                <FiCheck className="shrink-0 text-accent" aria-hidden="true" />
                {p.title}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            {plan === "one"
              ? "Tell me the days and times that suit you in the form."
              : `${COURSE.schedule} · ${COURSE.time}`}
          </p>
        </div>

        <div className="relative" aria-hidden="true">
          <div className="border-t-2 border-dashed border-line" />
          <span className="notch notch-l" />
          <span className="notch notch-r" />
        </div>

        <div className="p-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-subtle">
            {data.feeLabel}
          </p>
          <p className="mt-1 flex items-baseline gap-2 font-display">
            {data.oldFee && (
              <span className="text-lg text-subtle line-through">
                {formatTaka(data.oldFee)}
              </span>
            )}
            <span className="text-4xl font-bold text-fg">
              {formatTaka(data.fee)}
            </span>
            <span className="text-sm text-muted">taka</span>
          </p>
          <p className="mt-1 text-sm text-muted">{data.unit}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <a
          href={waLink(plan)}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-xl border border-line bg-ink-900 p-4 transition-all duration-300 hover:border-accent/50 motion-safe:hover:-translate-y-0.5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-ink-800 text-xl text-accent transition-colors group-hover:border-accent/40">
            <FaWhatsapp aria-hidden="true" />
          </span>
          <span>
            <span className="block text-xs text-muted">WhatsApp</span>
            <span className="block font-semibold text-fg">
              {CONTACT.whatsappDisplay}
            </span>
          </span>
        </a>
        <a
          href={`mailto:${CONTACT.email}`}
          className="group flex items-center gap-4 rounded-xl border border-line bg-ink-900 p-4 transition-all duration-300 hover:border-accent/50 motion-safe:hover:-translate-y-0.5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-ink-800 text-xl text-accent transition-colors group-hover:border-accent/40">
            <FiMail aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-muted">Email</span>
            <span className="block truncate font-semibold text-fg">
              {CONTACT.email}
            </span>
          </span>
        </a>
      </div>
    </aside>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function PTE() {
  const [plan, setPlan] = useState("one");

  useEffect(() => {
    const prev = document.title;
    document.title = "PTE Academic Coaching | Mehedi Hasan";
    return () => {
      document.title = prev;
    };
  }, []);

  const book = (id) => {
    setPlan(id);
    setTimeout(() => {
      document.getElementById("book")?.scrollIntoView({
        behavior: reduceMotion() ? "auto" : "smooth",
      });
    }, 80);
  };

  return (
    <>
      <Hero />

      {/* Plans */}
      <section
        id="plans"
        className="scroll-mt-20 border-t border-line py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <header className="mb-12 max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Choose your path
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Work with me one-to-one on exactly what is holding your score
              back, or join the full course with live classes and mock test
              feedback.
            </p>
          </header>

          <Reveal>
            <div className="grid gap-8 md:grid-cols-2">
              <TicketCard
                data={ONE_TO_ONE}
                selected={plan === "one"}
                onSelect={() => setPlan("one")}
                onBook={() => book("one")}
              />
              <TicketCard
                data={COURSE}
                selected={plan === "course"}
                onSelect={() => setPlan("course")}
                onBook={() => book("course")}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Details */}
      <section
        id="details"
        className="scroll-mt-20 border-t border-line py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <header className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                {plan === "one"
                  ? "How the 1-to-1 sessions work"
                  : "Inside the full course"}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {plan === "one"
                  ? "Every session is built around you: your target score, your weak areas, your questions."
                  : `${COURSE.classes} live classes over ${COURSE.weeks} weeks, covering every question type in Speaking, Writing, Reading and Listening.`}
              </p>
            </div>
            <PlanSwitch plan={plan} onChange={setPlan} />
          </header>

          <div key={plan} className="fade-up">
            {plan === "one" ? <OneToOneDetails /> : <CourseDetails />}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section
        id="book"
        className="relative scroll-mt-20 overflow-hidden border-t border-line py-20 md:py-28"
      >
        <div
          className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <header className="mb-12 max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Book your spot
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Fill in the form and your request goes straight to my inbox. I'll
              contact you to confirm the details.
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <BookingStub plan={plan} />
            <BookingForm plan={plan} onPlanChange={setPlan} />
          </div>
        </div>
      </section>
    </>
  );
}