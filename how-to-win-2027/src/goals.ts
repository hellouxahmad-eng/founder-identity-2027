/** The problems people arrive with. Each one opens a short list built from the top picks of the skills named here,
 *  and has its own link (for example /#need-clients) so a post on X can point straight at it.
 *  `pain` is written the way a person would say it. Change the wording freely; keep `skills` to ids that exist in data.ts. */
export interface Goal { id: string; pain: string; who: string; about: string; skills: string[] }
export const GOALS: Goal[] = [
  { id: 'need-clients', pain: 'I need clients', who: 'Designers, freelancers', about: 'Find the right people, start the conversation and close the deal.', skills: ['finding-clients', 'cold-outreach', 'sales-calls', 'contracts-and-onboarding'] },
  { id: 'clients-from-x', pain: 'I want clients from X', who: 'Designers, builders', about: 'Post work people remember, then turn that attention into enquiries.', skills: ['growing-on-x', 'portfolio', 'copywriting', 'cold-outreach'] },
  { id: 'charge-more', pain: 'I charge too little', who: 'Freelancers, agencies', about: 'Price on value, say the number out loud and hold it.', skills: ['pricing', 'sales-calls', 'portfolio'] },
  { id: 'better-design', pain: 'My designs look average', who: 'Designers', about: 'Layout, type, colour and motion. The things that make work look expensive.', skills: ['ui-foundations', 'type-and-colour', 'css-and-layout', 'motion-and-gsap'] },
  { id: 'no-users', pain: 'My product has no users', who: 'Founders', about: 'Get the first customers by hand, then build the channels that bring the rest.', skills: ['first-customers', 'copywriting', 'content-marketing', 'seo'] },
  { id: 'first-million', pain: 'I want my product at $1M', who: 'Founders', about: 'Pricing, selling and raising. No shortcut in here, only the parts that move revenue.', skills: ['saas-pricing', 'first-customers', 'sales-calls', 'fundraising'] },
  { id: 'idea-no-product', pain: 'I have an idea, no product', who: 'First time founders', about: 'Test the idea, then ship a small first version with AI doing the heavy lifting.', skills: ['startup-ideas', 'building-an-mvp', 'building-with-ai', 'prompting'] },
  { id: 'build-faster', pain: 'I build too slowly', who: 'Designers, builders', about: 'Webflow, Framer and AI tools, so a site takes days and not weeks.', skills: ['webflow', 'framer', 'ai-in-figma', 'building-with-ai'] },
];
