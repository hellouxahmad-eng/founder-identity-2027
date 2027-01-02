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
  /** The dollar figure on the site is: number of full courses x this. It is the average price of a paid online course in Podia's study of 132,009 course sales. Change both lines together if you use another source. */
  PAID_AVG: 137,
  PAID_SOURCE: 'https://podia.com/articles/how-much-should-you-charge-for-your-online-course',
  /** The short note beside your photo. It is written in your voice, so change it to your own words. */
  NOTE: 'Free courses for designers and founders, collected in one place so you do not have to hunt for them. Pick the problem you have, start with the first lesson and work down the list.',
};
