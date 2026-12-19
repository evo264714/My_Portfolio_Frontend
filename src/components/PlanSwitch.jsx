const options = [
  { id: "one", label: "1-to-1 Session" },
  { id: "course", label: "Full Course" },
];

export default function PlanSwitch({ plan, onChange, className = "" }) {
  return (
    <div
      role="radiogroup"
      aria-label="Choose a program"
      className={`relative inline-grid grid-cols-2 rounded-full border border-line bg-ink-900 p-1 ${className}`}
    >
      {/* Sliding pill */}
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent shadow-[0_8px_22px_-10px_var(--accent)] transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          transform: plan === "course" ? "translateX(100%)" : "translateX(0)",
        }}
      />

      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={plan === o.id}
          onClick={() => onChange(o.id)}
          className={`relative z-10 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
            plan === o.id ? "text-on-accent" : "text-muted hover:text-fg"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}