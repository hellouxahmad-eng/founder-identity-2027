/** Everything you may want to change later lives here. WEBSITE_URL can also be set as the VITE_WEBSITE_URL variable on Vercel. */
const env = ((import.meta as any).env || {});
export const CONFIG = {
  SITE_NAME: 'How to win in 2027',
  TAGLINE: 'Free courses, guides and templates for designers and founders.',
  WEBSITE_URL: (env.VITE_WEBSITE_URL || '').replace(/\/$/, ''),
  CREATOR_NAME: 'Ahmad Ali Khan',
  CREATOR_SHORT_NAME: 'Ahmad',
  X_USERNAME: 'ahmad_Uxflow',
  X_PROFILE: 'https://x.com/ahmad_Uxflow',
  CALENDLY: 'https://calendly.com/hellouxahmad/website-strategy-call',
  EMAIL: 'hellouxahmad@gmail.com',
  ATTRIBUTION: 'Made with Love by Ahmad.',
  LINKS_COLLECTED: 'January 2027',
};
