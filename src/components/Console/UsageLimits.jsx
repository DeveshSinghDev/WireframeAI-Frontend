import { BotIcon, SparkleIcon, Wand2 } from "lucide-react";
import { formatResetTime } from "../../utils/usage";

const formatCount = (value) => (typeof value === "number" ? value : "—");

const StatusDot = ({ count }) => {
  const tone =
    typeof count !== "number"
      ? "bg-(--color-rule)"
      : count > 0
        ? "bg-(--color-success)"
        : "bg-(--color-error)";
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone}`} aria-hidden="true" />;
};

const UsageLimits = ({ usage, loading = false, theme }) => {
  const generations = formatCount(usage?.generation);
  const edits = formatCount(usage?.editing);
  const resetTime = usage?.resetAt ? formatResetTime(usage.resetAt) : null;
  const generationLabel = usage?.generation === 1 ? "generation left" : "generations left";
  const editingLabel = usage?.editing === 1 ? "edit left" : "edits left";
  const label = loading
    ? "Loading AI usage"
    : `${generations} ${generationLabel}, ${edits} ${editingLabel}${resetTime ? `. Limits reset at ${resetTime}` : ""}`;

  return (
    <div
      className="inline-flex absolute right-0 h-10 items-center rounded-full border border-(--border) bg-(--bg)  text-(--text-muted) whitespace-nowrap"
      data-mode={theme}
      role="status"
      aria-live="polite"
      aria-label={label}
      title={resetTime ? `Limits reset at ${resetTime}` : undefined}
    >
      <span className="inline-flex items-center gap-2 px-3" aria-hidden="true">
        <StatusDot count={usage?.generation} />
        <span className="inline-flex items-center gap-2">
          <span className="[font-family:var(--font-display)] leading-none tabular-nums">
            {generations}
          </span>
          <span className="text-[length:--text-xs] relative inline-flex font-medium leading-none text-(--text-muted)">
            <BotIcon /> <SparkleIcon fill="white" size={15} className="absolute left-3 top-0" color="#7575ff" />
          </span>
        </span>
      </span>
      <span className="h-full w-px bg-(--border)" aria-hidden="true" />
      <span className="inline-flex items-center gap-2 px-3" aria-hidden="true">
        <StatusDot count={usage?.editing} />
        <span className="inline-flex items-center gap-1">
          <span className="[font-family:var(--font-display)]   leading-none tabular-nums">
            {edits}
          </span>
          <span className="text-[length:--text-xs] relative inline-flex font-medium leading-none text-(--text-muted)">
            <Wand2 size={20} /> <SparkleIcon fill="white" className="absolute left-2 bottom-2" size={15} color="#7575ff" />
          </span>
        </span>
      </span>
    </div>
  );
};

export default UsageLimits;
