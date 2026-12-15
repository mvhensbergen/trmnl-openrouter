function shape(input) {
  if (!input || typeof input !== "object") return input;

  if (input.error) {
    return {
      has_error: true,
      error_message: (input.error.message || "Could not reach OpenRouter")
    };
  }

  const d = input.data || {};
  const credits = Number(d.total_credits) || 0;
  const usage = Number(d.total_usage) || 0;
  const remaining = Math.max(credits - usage, 0);

  // percentage is derived from a single rounded value so used + remaining always total 100
  const usedPct = credits > 0 ? Math.round((usage / credits) * 100) : 0;
  const clampedPct = Math.min(Math.max(usedPct, 0), 100);

  return {
    has_error: false,
    has_credits: credits > 0,
    total_credits: credits,
    total_usage: usage,
    remaining: remaining,
    used_pct: clampedPct,
    remaining_pct: 100 - clampedPct,
    usage_fmt: usage.toFixed(2),
    remaining_fmt: remaining.toFixed(2),
    credits_fmt: credits.toFixed(2)
  };
}

async function run(input) {
  return shape(input);
}
