import { createRateLimiter } from "../utils/rateLimiter";

export const RL_MAX = 10;
export const RL_WIN = 24 * 60 * 60 * 1000;

export const LANG_DEMO_LIMITER = createRateLimiter({
  key: "agni_lang_demo_calls",
  max: RL_MAX,
  windowMs: RL_WIN,
});

export const UC_DEMO_LIMITER = createRateLimiter({
  key: "agni_uc_demo_calls",
  max: RL_MAX,
  windowMs: RL_WIN,
});
