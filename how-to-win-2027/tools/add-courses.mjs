// One-off used in January 2027 to add researched courses and videos to src/data.ts, drop weak posts and mark top picks.
// Kept for the record; src/data.ts is the source of truth and can be edited by hand.
import fs from 'node:fs';
const { TRACKS } = await import('../src/data.ts');
const stop = id => TRACKS.flatMap(t => t.stops).find(s => s.id === id);
const add = (id, rows) => stop(id).items.push(...rows);
const drop = (id, parts) => { const s = stop(id), n = s.items.length; s.items = s.items.filter(r => !parts.some(p => r[1].includes(p))); if (n - s.items.length !== parts.length) throw new Error('drop ' + id); };
const top = (id, part) => { const r = stop(id).items.find(r => r[1].includes(part)); if (!r) throw new Error('top ' + id + ' ' + part); r[5] = r[5] || ''; r[6] = true; };
const T = true, HS = 'HubSpot Academy', AH = 'Ahrefs Academy', YC = 'Y Combinator', FCC = 'freeCodeCamp', WU = 'Webflow University';

add('finding-clients', [['The Freelancer\u2019s Journey, in the Webflow video library', 'https://help.webflow.com/videos', WU, 'Course', 'A free, full course on building a freelance web design career.', '', T]]);
add('sales-calls', [
  ['Inbound Sales Certification', 'https://academy.hubspot.com/courses/inbound-sales', HS, 'Course', 'Free certification on finding buyers, outreach and running the conversation.', '3 hr 6 min, 22 videos', T],
  ['How to Sell, by Tyler Bosmeny', 'https://blog.ycombinator.com/how-to-sell-by-tyler-bosmeny/', YC, 'Video', 'Why the founder has to make the first sales, and how to do it.'],
  ['Free Sales Training', 'https://www.hubspot.com/sales/sales-training', HS, 'Course', 'All of HubSpot\u2019s free sales courses in one place.']]);
add('pricing', [
  ['How To Charge For Design: Value Based Pricing', 'https://www.youtube.com/watch?v=ivKnj9ffcmE', 'The Futur', 'Video', 'Chris Do on pricing the client, not the job.', '', T],
  ['How to price design services', 'https://www.logodesignlove.com/how-to-price-design-services', 'Logo Design Love', 'Video', 'A Chris Do workshop on pricing logos and other design work.', '30 min']]);
add('first-customers', [['The latest Startup School talks', 'https://www.ycombinator.com/blog/startup-school-videos', YC, 'Video', 'The talks in one place, including how to get your first customers.', '', T]]);
add('copywriting', [
  ['Copywriting for Beginners and Pros', 'https://inventicity.com/copywriting-course-online/', 'Inventicity', 'Course', 'A free video series with worksheets and exercises.', '14 videos', T],
  ['The Secrets of Copywriting: free 5 hour course', 'https://classcentral.com/course/youtube-the-secrets-of-copywriting-how-to-make-money-with-copy-and-marketing-free-5-hour-course-163676', 'Copy That, via Class Central', 'Course', 'A free YouTube course that starts from zero.', '5 hr'],
  ['Basic Concepts and Techniques for Copywriting', 'https://alison.com/courses/basic-concepts-and-techniques-for-copywriting/content', 'Alison', 'Course', 'Free with ads, and it includes video.', '1.5 to 3 hr']]);
add('seo', [
  ['SEO Course for Beginners', 'https://ahrefs.com/academy/seo-training-course', AH, 'Course', 'Free with no signup. Keywords, on page, links and technical basics.', '2 hr, 14 lessons', T],
  ['The Best of AhrefsTV', 'https://ahrefs.com/academy/ahrefs-youtube', AH, 'Course', 'Their best SEO tutorials arranged as a course.', '5 hr 49 min, 28 lessons'],
  ['Technical SEO Course', 'https://ahrefs.com/academy/technical-seo-course', AH, 'Course', 'Keep a site healthy for search. Free, no enrolment.']]);
add('content-marketing', [
  ['Content Marketing Certification', 'https://academy.hubspot.com/courses/content-marketing', HS, 'Course', 'Free certification, from strategy to a long term content plan.', '8 hr 23 min, 54 videos', T],
  ['Blogging for Business', 'https://ahrefs.com/academy/blogging-for-business', AH, 'Course', 'How to grow a blog and turn readers into customers.', '4 hr 56 min, 40 lessons'],
  ['Video Marketing Course', 'https://ahrefs.com/academy/video-marketing-course', AH, 'Course', 'Using YouTube to attract and convert an audience.'],
  ['Digital Marketing Course', 'https://ahrefs.com/academy/digital-marketing-course', AH, 'Course', 'The fundamentals of online marketing in one free course.']]);
add('growing-on-x', [
  ['Social Media Marketing Certification', 'https://academy.hubspot.com/courses/social-media', HS, 'Course', 'Free certification on a social strategy that grows a business.', '5 hr 18 min, 38 videos', T],
  ['Social Media Marketing II', 'https://academy.hubspot.com/courses/social_media_ii', HS, 'Course', 'Advanced tactics, including community led growth.', '3 hr 21 min, 20 videos']]);
add('email-marketing', [['Email Marketing Certification', 'https://academy.hubspot.com/courses/email-marketing', HS, 'Course', 'Free certification on strategy, segmentation, design and testing.', '3 hr 59 min, 31 videos', T]]);
add('ui-foundations', [
  ['Learn Figma for UI/UX Design', 'https://www.freecodecamp.org/news/learn-figma-for-ui-ux-design', FCC, 'Course', 'A video course from Figma basics to high fidelity screens.', '6 hr', T],
  ['UI Design with Figma: full tutorial', 'https://www.freecodecamp.org/news/ui-design-with-figma-tutorial', FCC, 'Course', 'The whole tool, from a blank file to a finished design.'],
  ['Intro to UI Design Fundamentals', 'https://scrimba.com/g/gdesign', 'Scrimba', 'Course', 'Gary Simon\u2019s free interactive course.']]);
add('css-and-layout', [
  ['Learn HTML & CSS: full course for beginners', 'https://www.youtube.com/watch?v=a_iQb1lnAEQ', FCC, 'Video', 'Build projects and solve coding challenges as you go.', '5 hr 21 min', T],
  ['Web Development with HTML & CSS', 'https://www.freecodecamp.org/news/learn-web-development-with-this-free-20-hour-course/', FCC, 'Course', 'From the first tag to a deployed site with several pages.', '20 hr'],
  ['HTML and CSS from scratch', 'https://www.freecodecamp.org/news/html-css-11-hour-course', FCC, 'Course', 'John Smilga\u2019s project based course.', '11 hr 30 min'],
  ['Full CSS course, with flexbox and grid', 'https://www.freecodecamp.org/news/full-css-course-flexbox-grid/', FCC, 'Course', 'CSS in 83 short parts.', '1 hr 30 min']]);
add('webflow', [
  ['Webflow 101', 'https://university.webflow.com/courses/webflow-101', WU, 'Course', 'Build a full landing page step by step while you learn the fundamentals.', '', T],
  ['Webflow 101 crash course', 'https://university.webflow.com/courses/webflow-101-crash-course', WU, 'Course', 'Short lessons on the box model, HTML, CSS and the Designer.'],
  ['All Webflow University courses', 'https://university.webflow.com/courses', WU, 'Course', 'Every free official course, including accessibility.'],
  ['Webflow for Beginners: full tutorial', 'https://webdesign.tutsplus.com/webflow-for-beginners-full-webflow-tutorial--ytc-19c', 'Envato Tuts+', 'Course', 'A free video course from the basics to launching a first site.']]);
add('framer', [
  ['Framer Fundamentals', 'https://framer.com/academy/courses/fundamentals', 'Framer Academy', 'Course', 'The official free course for designers coming from Figma.', '', T],
  ['Framer Navigator', 'https://framer.university', 'Framer University', 'Course', 'Learn the fundamentals of Framer for free.']]);
add('motion-and-gsap', [
  ['GSAP learning center', 'https://gsap.com/community/learning', 'GSAP', 'Video', 'Official video tutorials, including Learn GSAP in 23 Minutes.', '', T],
  ['Getting Started with GSAP', 'https://vimeo.com/371944028', 'GSAP', 'Video', 'The official fast start: load it and write a first animation.'],
  ['Animate Anything with GSAP: complete course', 'https://classcentral.com/classroom/youtube-animate-anything-with-gsap-complete-gsap-course-295922', 'Sheryians, via Class Central', 'Course', 'Animation, ScrollTrigger, SVG and several projects.', '10 videos'],
  ['GSAP 3 crash course', 'https://classcentral.com/course/youtube-gsap-3-0-crash-course-javascript-animation-library-153840', 'Class Central', 'Video', 'Turns a design into a working browser animation.', '23 min']]);
add('building-an-mvp', [['How to Build an MVP, with Michael Seibel', 'https://ycombinator.com/library/Io-how-to-build-an-mvp', YC, 'Video', 'Ship something simple, then learn from real users.', '17 min', T]]);
add('prompting', [
  ['Anthropic Academy', 'https://www.anthropic.com/learn', 'Anthropic', 'Course', 'Free courses with certificates, starting with AI Fluency.', '', T],
  ['Anthropic courses on Skilljar', 'https://anthropic.skilljar.com/', 'Anthropic', 'Course', 'Claude 101, AI Fluency and more.'],
  ['Get Started with Prompt Engineering for Claude', 'https://www.futurelearn.com/courses/fundamentals-of-prompt-engineering-with-claude', 'FutureLearn', 'Course', 'The foundations of prompting, step by step.']]);
add('building-with-ai', [
  ['Vibe Coding 101 with Replit', 'https://www.deeplearning.ai/short-courses/vibe-coding-101-with-replit/', 'DeepLearning.AI', 'Course', 'Build and deploy two apps with an AI coding agent.', '1 hr 34 min, 7 videos', T],
  ['Vibe Coding with Replit', 'https://www.datacamp.com/courses/vibe-coding-with-replit', 'DataCamp', 'Course', 'A free course that goes from idea to prototype.', '2 hr'],
  ['10 free Anthropic courses on Coursera', 'https://blog.coursera.org/10-free-anthropic-ai-courses-launch-today-on-coursera-with-more-coming-each-month-to-help-learners-stay-current/', 'Coursera', 'Course', 'Includes Claude Code 101 for getting started with coding agents.']]);
add('saas-pricing', [['Startup Pricing 101, with Kevin Hale', 'https://ycombinator.com/library/6h-startup-pricing-101', YC, 'Video', 'The pricing thermometer and the mistakes founders repeat.', '20 min', T]]);
add('fundraising', [
  ['Aaron Harris on fundraising and meeting investors', 'https://www.ycombinator.com/blog/aaron-harris-on-fundraising-and-meeting-with-investors', YC, 'Article', 'A podcast episode with a full transcript.'],
  ['Fundraising advice for YC companies', 'https://blog.ycombinator.com/fundraising-advice-for-yc-companies', YC, 'Article', 'How much of the company to sell and how much to raise.']]);

drop('finding-clients', ['godaddy.com', 'websitesetup.org']); drop('pricing', ['elementor.com']); drop('portfolio', ['godaddy.com', 'wix.com', 'elementor.com']);
drop('seo', ['godaddy.com', 'reliablesoft']); drop('content-marketing', ['stoneandchalk']); drop('first-customers', ['stoneandchalk', 'inc.com']); drop('building-an-mvp', ['upwork.com']); drop('copywriting', ['semrush.com']);
top('cold-outreach', 'nutshell.com'); top('contracts-and-onboarding', 'free-contract-for-web-designers'); top('portfolio', 'design-portfolio-examples'); top('type-and-colour', 'typography-in-ten-minutes');
top('accessibility', 'foundations-course'); top('ai-images', 'docs.midjourney.com'); top('ai-in-figma', '41159774633879'); top('startup-ideas', 'startupschool.org'); top('fundraising', 'how-to-raise-a-seed-round/');

const rank = r => (r[6] ? 0 : 2) + (r[3] === 'Course' || r[3] === 'Video' ? 0 : 1);
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
let out = `/** The whole map. Add a resource by adding one row:
 *  [title, url, source, type, one line on why it is worth opening, length if the source states one, true for a top pick].
 *  Counts on the site are computed from this file, never typed by hand. Stops are listed from the first skill to learn to the last. */
export type Kind = 'Course' | 'Video' | 'Guide' | 'Docs' | 'Article' | 'Template' | 'Cloneable' | 'Examples';
export type Row = [title: string, url: string, source: string, kind: Kind, note: string, length?: string, top?: boolean];
export interface Stop { id: string; name: string; short: string; about: string; x: number; y: number; items: Row[] }
export interface Track { id: string; name: string; color: string; cx: number; about: string; stops: Stop[] }

export const TRACKS: Track[] = [\n`;
for (const t of TRACKS) {
  out += `  { id: ${q(t.id)}, name: ${q(t.name)}, color: ${q(t.color)}, cx: ${t.cx}, about: ${q(t.about)}, stops: [\n`;
  for (const s of t.stops) {
    const items = s.items.map((r, i) => [r, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]);
    out += `    { id: ${q(s.id)}, name: ${q(s.name)}, short: ${q(s.short)}, about: ${q(s.about)}, x: ${s.x}, y: ${s.y}, items: [\n` + items.map(r => { const a = r.slice(0, 5).map(q); if (r[5] || r[6]) a.push(q(r[5] || '')); if (r[6]) a.push('true'); return `      [${a.join(', ')}],`; }).join('\n') + `\n    ] },\n`;
  }
  out += `  ] },\n`;
}
out += `];
export const STOPS = TRACKS.flatMap(t => t.stops.map((s, i) => ({ ...s, track: t, n: i + 1 })));
export const ALL = STOPS.flatMap(s => s.items);
export const TOTAL = ALL.length;
/** Courses and videos, as opposed to things you read. */
export const LESSONS = ALL.filter(r => r[3] === 'Course' || r[3] === 'Video').length;
/** Hours of video, counted only from lengths the sources state themselves, so the real figure is higher. */
export const HOURS = Math.floor(ALL.reduce((h, r) => { const m = /^(?:(\\d+) hr)?\\s*(?:(\\d+) min)?(?:,|$)/.exec(r[5] || ''); return h + (m && (m[1] || m[2]) ? +(m[1] || 0) + +(m[2] || 0) / 60 : 0); }, 0));
`;
fs.writeFileSync(new URL('../src/data.ts', import.meta.url), out);
