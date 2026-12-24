const LIMIT_REACHED = /limit reached/i;

export const formatResetTime = (resetAt) => {
  if (!resetAt) return null;
  const date = new Date(resetAt);
  if (Number.isNaN(date.getTime())) return null;

  const now = new Date();
  const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);

  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();
  if (sameDay) return time;

  const day = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }),
  }).format(date);
  return `${day}, ${time}`;
};

export const appendResetTime = (message, resetAt) => {
  if (!message || !resetAt || !LIMIT_REACHED.test(message)) return message;
  const formatted = formatResetTime(resetAt);
  if (!formatted) return message;
  const clean = message.replace(/[.\s]+$/, "");
  return `${clean}. Limits reset at ${formatted}.`;
};
