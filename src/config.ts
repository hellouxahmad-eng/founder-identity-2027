/**
 * Founder Identity 2027. Central configuration.
 * Everything that names the creator, the launch post or the site lives here and nowhere else.
 * Change a value, rebuild, and every button, copy action, card and meta tag follows.
 */
/** Values set in the hosting dashboard (Vercel: Settings, Environment Variables) win over the defaults below. */
const env = ((import.meta as any).env || {}) as Record<string, string | undefined>;

export const CONFIG = {
  PROJECT_NAME: 'Founder Identity',
  PROJECT_EDITION: '2027',

  CREATOR_NAME: 'Ahmad Ali Khan',
  CREATOR_SHORT_NAME: 'Ahmad',
  CREATOR_X_HANDLE: 'ahmad_Uxflow',
  CREATOR_X_URL: 'https://x.com/ahmad_Uxflow',
  /** Put your photo at public/creator.jpg. Until it exists the site shows your initial instead. */
  CREATOR_PROFILE_IMAGE: '/creator.jpg',
  CREATOR_EMAIL: 'hellouxahmad@gmail.com',
  CALENDLY_URL: 'https://calendly.com/hellouxahmad/website-strategy-call',

  /**
   * The announcement post on X, for example https://x.com/ahmad_Uxflow/status/1234567890.
   * Leave empty until the post exists: every button and preview that depends on it stays hidden.
   * After launch, set the environment variable VITE_X_LAUNCH_POST_URL and redeploy. No code change needed.
   */
  X_LAUNCH_POST_URL: env.VITE_X_LAUNCH_POST_URL || '',

  /**
   * Final deployed address without a trailing slash, for example https://founderidentity.com.
   * Used for the canonical tag, social previews, sitemap, the share caption and the address printed on cards.
   * Leave empty and the site falls back to whatever address it is served from.
   * Environment variable: VITE_WEBSITE_URL.
   */
  WEBSITE_URL: env.VITE_WEBSITE_URL || '',

  /** Community wall. No backend is connected, so it stays off. See README. */
  COMMUNITY_ENDPOINT: '',
} as const;
