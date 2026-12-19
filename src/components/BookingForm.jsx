import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiTarget,
  FiClock,
  FiMessageSquare,
  FiMinus,
  FiPlus,
  FiSend,
  FiLoader,
  FiCheck,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import PlanSwitch from "./PlanSwitch";
import { ONE_TO_ONE, COURSE, formatTaka, waLink } from "../Data/pte";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_PTE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const TARGETS = ["50", "58", "65", "79", "Not sure yet"];

const fieldClass =
  "w-full rounded-lg border border-line bg-ink-800 py-3 pl-11 pr-4 text-fg placeholder-subtle transition-all duration-300 hover:border-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  target: "",
  attempt: "",
  sessions: 1,
  when: "",
  message: "",
  company: "", // honeypot
};

function Field({ id, label, icon: Icon, multiline = false, children }) {
  return (
    <div className="group">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
        {label}
      </label>
      <div className="relative">
        <Icon
          aria-hidden="true"
          className={`pointer-events-none absolute left-4 text-base text-subtle transition-colors duration-300 group-focus-within:text-accent ${
            multiline ? "top-4" : "top-1/2 -translate-y-1/2"
          }`}
        />
        {children}
      </div>
    </div>
  );
}

export default function BookingForm({ plan, onPlanChange }) {
  const isOne = plan === "one";
  const [form, setForm] = useState(emptyForm);
  const [areas, setAreas] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(null);
  const confirmRef = useRef(null);

  useEffect(() => {
    if (done) confirmRef.current?.focus();
  }, [done]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const toggleArea = (task) =>
    setAreas((a) =>
      a.includes(task) ? a.filter((t) => t !== task) : [...a, task],
    );

  const setSessions = (n) =>
    setForm((f) => ({ ...f, sessions: Math.min(10, Math.max(1, n)) }));

  const total = isOne ? ONE_TO_ONE.fee * form.sessions : COURSE.fee;
  const planName = isOne ? ONE_TO_ONE.name : COURSE.name;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (form.company) return; // bots fill the hidden field

    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    if (!name || !email || !phone) {
      toast.error("Please fill in your name, email and WhatsApp number.");
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      toast.error("Booking isn't configured yet. Please message me on WhatsApp.");
      console.error(
        "Missing EmailJS keys in .env (VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_PTE_TEMPLATE_ID / VITE_EMAILJS_PUBLIC_KEY). Restart the dev server.",
      );
      return;
    }

    setIsSubmitting(true);
    const t = toast.loading("Sending your request...");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          plan: planName,
          name,
          email,
          phone,
          target_score: form.target || "Not given",
          sessions: isOne ? String(form.sessions) : "N/A",
          weak_areas: isOne
            ? areas.length
              ? areas.join(", ")
              : "Not specified"
            : "N/A",
          preferred_time: isOne
            ? form.when.trim() || "Not specified"
            : `${COURSE.schedule}, ${COURSE.time}`,
          attempt: isOne ? "N/A" : form.attempt || "Not given",
          price: isOne
            ? `${formatTaka(ONE_TO_ONE.fee)} taka x ${form.sessions} = ${formatTaka(total)} taka`
            : `${formatTaka(COURSE.fee)} taka (offer price)`,
          message: form.message.trim() || "No message",
          time: new Date().toLocaleString(),
        },
        { publicKey: PUBLIC_KEY },
      );

      toast.dismiss(t);
      setDone({ plan, planName, name, email, phone, total });
      setForm(emptyForm);
      setAreas([]);
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.dismiss(t);
      toast.error("Request not sent. Please try again or message me on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ── Success ── */
  if (done) {
    return (
      <div
        ref={confirmRef}
        tabIndex={-1}
        role="status"
        className="relative rounded-2xl border border-line bg-ink-900 p-8 text-center outline-none sm:p-12"
      >
        <span
          className="stamp absolute right-5 top-5 rounded-md border-2 border-accent px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-accent sm:right-8 sm:top-8 sm:text-sm"
          aria-hidden="true"
        >
          Request sent
        </span>

        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-2xl text-accent">
          <FiCheck aria-hidden="true" />
        </span>

        <h3 className="mt-6 font-display text-2xl font-bold text-fg">
          You're on my list, {done.name.split(" ")[0]}
        </h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          I've received your request for the{" "}
          <span className="font-medium text-fg">{done.planName}</span>. I'll
          contact you on WhatsApp or email to confirm the details. Nothing has
          been charged.
        </p>

        <dl className="mx-auto mt-7 max-w-sm space-y-2 rounded-xl border border-dashed border-line p-5 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Program</dt>
            <dd className="font-medium text-fg">{done.planName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">
              {done.plan === "one" ? "Estimated total" : "Course fee"}
            </dt>
            <dd className="font-medium text-fg">
              {formatTaka(done.total)} taka
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">WhatsApp</dt>
            <dd className="font-medium text-fg">{done.phone}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waLink(done.plan)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-all duration-300 hover:bg-accent/90 motion-safe:hover:-translate-y-0.5"
          >
            <FaWhatsapp aria-hidden="true" />
            Message me on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setDone(null)}
            className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-fg transition-all duration-300 hover:border-accent/50 hover:bg-ink-800"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  /* ── Form ── */
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-line bg-ink-900 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-fg">
            Reserve your spot
          </h3>
          <p className="mt-1 text-sm text-muted">
            Your request goes straight to my inbox.
          </p>
        </div>
        <PlanSwitch plan={plan} onChange={onPlanChange} />
      </div>

      {/* Honeypot: invisible to people, bots tend to fill it */}
      <input
        type="text"
        name="company"
        value={form.company}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" icon={FiUser}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            maxLength={80}
            required
            className={fieldClass}
          />
        </Field>

        <Field id="phone" label="WhatsApp number" icon={FiPhone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="01XXXXXXXXX"
            pattern="[0-9+ ]{7,20}"
            title="Digits only, 7 to 20 characters (a + at the start is fine)"
            value={form.phone}
            onChange={handleChange}
            required
            className={fieldClass}
          />
        </Field>

        <Field id="email" label="Email" icon={FiMail}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            maxLength={120}
            required
            className={fieldClass}
          />
        </Field>

        <Field id="target" label="Target score" icon={FiTarget}>
          <select
            id="target"
            name="target"
            value={form.target}
            onChange={handleChange}
            className={fieldClass}
          >
            <option value="">Choose a target</option>
            {TARGETS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Plan-specific fields */}
      <div key={plan} className="fade-up space-y-6">
        {isOne ? (
          <>
            <div>
              <p className="mb-3 text-sm font-medium text-fg">
                Which question types hold your score back?{" "}
                <span className="font-normal text-muted">(optional)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {ONE_TO_ONE.tasks.map((task) => {
                  const on = areas.includes(task);
                  return (
                    <button
                      key={task}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleArea(task)}
                      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-300 ${
                        on
                          ? "border-accent bg-accent text-on-accent shadow-[0_8px_20px_-10px_var(--accent)]"
                          : "border-line text-muted hover:border-accent/50 hover:text-fg"
                      }`}
                    >
                      {task}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium text-fg">
                  Number of sessions
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSessions(form.sessions - 1)}
                    disabled={form.sessions <= 1}
                    aria-label="Fewer sessions"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-muted transition-all duration-300 hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiMinus aria-hidden="true" />
                  </button>
                  <span
                    className="min-w-10 text-center font-display text-2xl font-bold text-fg"
                    aria-live="polite"
                  >
                    {form.sessions}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSessions(form.sessions + 1)}
                    disabled={form.sessions >= 10}
                    aria-label="More sessions"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-muted transition-all duration-300 hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiPlus aria-hidden="true" />
                  </button>
                </div>
              </div>

              <Field id="when" label="Days and times that suit you" icon={FiClock}>
                <input
                  id="when"
                  name="when"
                  placeholder="e.g. weekends, evenings"
                  value={form.when}
                  onChange={handleChange}
                  maxLength={120}
                  className={fieldClass}
                />
              </Field>
            </div>
          </>
        ) : (
          <>
            <p className="flex items-start gap-3 rounded-lg border border-line bg-ink-800/60 p-4 text-sm leading-relaxed text-muted">
              <FiClock
                className="mt-0.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>
                Live classes run{" "}
                <span className="font-medium text-fg">{COURSE.schedule}</span>,{" "}
                <span className="font-medium text-fg">{COURSE.time}</span>, for{" "}
                {COURSE.weeks} weeks ({COURSE.classes} classes).
              </span>
            </p>

            <Field id="attempt" label="Have you taken PTE before?" icon={FiTarget}>
              <select
                id="attempt"
                name="attempt"
                value={form.attempt}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="">Choose one</option>
                <option value="First time">This will be my first time</option>
                <option value="Retaking">I'm retaking the test</option>
              </select>
            </Field>
          </>
        )}
      </div>

      <Field id="message" label="Anything else I should know?" icon={FiMessageSquare} multiline>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Optional: your exam date, current score, questions..."
          value={form.message}
          onChange={handleChange}
          maxLength={800}
          className={`${fieldClass} resize-y`}
        />
      </Field>

      {/* Total */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-line bg-ink-800/50 px-5 py-4">
        <p className="text-sm text-muted">
          {isOne
            ? `${formatTaka(ONE_TO_ONE.fee)} taka × ${form.sessions} session${
                form.sessions > 1 ? "s" : ""
              }`
            : "Course offer price"}
        </p>
        <p className="font-display text-2xl font-bold text-fg">
          {formatTaka(total)}{" "}
          <span className="text-sm font-medium text-muted">taka</span>
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3.5 font-semibold text-on-accent transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_12px_28px_-12px_var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 motion-safe:hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {isSubmitting ? (
          <>
            <FiLoader className="animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            {isOne ? "Request my slot" : "Request my seat"}
            <FiSend
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <p className="text-center text-sm text-muted">
        Sending this form doesn't charge you. I'll contact you to confirm. Prefer
        WhatsApp?{" "}
        <a
          href={waLink(plan)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent hover:underline"
        >
          Message me directly
        </a>
      </p>
    </form>
  );
}