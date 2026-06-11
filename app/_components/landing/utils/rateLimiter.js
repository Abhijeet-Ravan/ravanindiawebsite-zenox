const DAY_MS = 24 * 60 * 60 * 1000;

function safeRead(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function createRateLimiter({ key, max = 10, windowMs = DAY_MS }) {
  function getCalls() {
    const now = Date.now();
    return (safeRead(key).calls || []).filter((t) => t > now - windowMs);
  }

  function check() {
    const calls = getCalls();
    const oldest = calls.length ? Math.min(...calls) : null;
    return { allowed: calls.length < max, count: calls.length, oldest };
  }

  function record() {
    const calls = [...getCalls(), Date.now()];
    safeWrite(key, { calls });
  }

  return { check, record, max, windowMs };
}

export function formatRateLimitReset(oldest, windowMs = DAY_MS) {
  if (!oldest) return "24h";
  const ms = oldest + windowMs - Date.now();
  if (ms <= 0) return "now";
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
