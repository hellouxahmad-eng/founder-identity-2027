// One-off used in January 2027: adds about 75 full courses and 30 videos to src/data.ts. Every link came from a live search result.
// It also stops counting catalogue pages (a list of courses is not a course) now that the courses inside them are listed one by one.
import fs from 'node:fs';
const file = new URL('../src/data.ts', import.meta.url), text = fs.readFileSync(file, 'utf8');
const { TRACKS } = await import('../src/data.ts');
const stop = id => { const s = TRACKS.flatMap(t => t.stops).find(s => s.id === id); if (!s) throw new Error(id); return s; };
const have = new Set(TRACKS.flatMap(t => t.stops.flatMap(s => s.items.map(r => r[1].replace(/\/$/, '')))));
let added = { Course: 0, Video: 0 }, skipped = [];
const add = (id, kind, source, base, rows) => rows.forEach(([title, path, note, len = '', was = 0]) => {
  const url = base + path; if (have.has(url.replace(/\/$/, ''))) return skipped.push(url);
  have.add(url.replace(/\/$/, '')); added[kind]++; const r = [title, url, source, kind, note, len, false]; if (was) r.push(was); stop(id).items.push(r);
});
const C = 'Course', V = 'Video';
const HS = 'HubSpot Academy', hs = 'https://academy.hubspot.com/courses/', hl = 'https://academy.hubspot.com/lessons/';
const SR = 'Semrush Academy', sr = 'https://www.semrush.com/academy/courses/', AH = 'Ahrefs Academy', ah = 'https://ahrefs.com/academy/';
const WU = 'Webflow University', wu = 'https://university.webflow.com/', DL = 'DeepLearning.AI', dl = 'https://www.deeplearning.ai/courses/';
const AN = 'Anthropic', an = 'https://anthropic.skilljar.com/', CV = 'Canva Design School', cv = 'https://www.canva.com/design-school/courses/';
const YC = 'Y Combinator', yc = 'https://www.ycombinator.com/library/', FA = 'Framer Academy', fa = 'https://www.framer.com/academy/', FCC = 'freeCodeCamp', fcc = 'https://www.freecodecamp.org/news/';

/* ---------- courses ---------- */
add('sales-calls', C, HS, hs, [
  ['Frictionless Sales', 'frictionless-sales', 'Take the friction out of how you sell. A free certification course.', '1 hr 46 min, 5 lessons'],
  ['Sales Management Training', 'sales-manager-training-program', 'Define a sales process, then hire, coach and onboard a team.', '4 hr 39 min, 8 lessons'],
  ['Sales Enablement', 'sales-enablement', 'Line up marketing and sales around the same revenue goals.']]);
add('sales-calls', C, 'Pipedrive', 'https://www.pipedrive.com/en/resources/', [['The Sales Pipeline Course', 'sales-pipeline-course', 'Eleven lessons from a Pipedrive co-founder, as a free ebook and email course.', '11 lessons']]);
add('finding-clients', C, HS, hs, [['Growth-Driven Design for Agencies', 'growth-driven-design-agency', 'Grow an agency by selling websites as an ongoing service.']]);
add('first-customers', C, HS, hs, [['Build Your Lead Engagement Strategy', 'build-lead-engagement-strategy', 'Forms, landing pages and calls to action that turn visitors into leads.', '3 hr, 6 lessons']]);
add('seo', C, HS, hs, [
  ['AEO Fundamentals', 'seo-training', 'Show up in search results and in AI answers. Free certification.'],
  ['Web Optimization', 'website-optimization', 'Fix common site issues, improve SEO and tune for mobile.', '1 hr 43 min, 6 lessons']]);
add('seo', C, SR, sr, [
  ['SEO Essentials with Semrush', 'seo-essentials-with-semrush/', 'Keyword research, on page, technical and off page SEO for beginners.', '18 lessons'],
  ['Keyword Research Essentials', 'keyword-research/', 'Find, group and map keywords, and research AI prompts.', '1 hr 52 min'],
  ['Local SEO Essentials', 'local-seo-essentials-with-semrush/', 'Google Business Profile, reviews, citations and Maps rankings.', 'Under 2 hr, 15 lessons'],
  ['On-Page SEO and AI Search Essentials', 'on-page-seo-essentials-with-semrush/', 'Title tags, headings and content structure. No coding needed.'],
  ['Technical SEO and AI Search Essentials', 'techincal-seo-and-ai-search-essentials-with-semrush/', 'Make a site readable to Googlebot and AI crawlers.']]);
add('seo', C, SR, 'https://semrush.com/academy/courses/', [['Content-Led SEO with Brian Dean', 'content-led-seo-course-with-brian-dean/', 'Create content that ranks, then promote it so it earns links.']]);
add('seo', C, AH, ah, [
  ['Local SEO Course', 'local-seo-course', 'More local traffic and customers. No sign up needed.'],
  ['Answer Engine Optimization Course', 'aeo-course', 'How AI search works and how to get a brand recommended by it.', '1 hr 26 min, 12 lessons']]);
add('content-marketing', C, HS, hs, [
  ['Digital Marketing Certification', 'digital-marketing', 'SEO, social, email and content pulled into one strategy.', '3 hr 24 min, 10 lessons'],
  ['Inbound Marketing Certification', 'inbound-marketing', 'Buyer personas, the buyer journey and a plan for sharing content.'],
  ['Inbound Marketing Optimization', 'inbound-marketing-optimization', 'Conversion rate, analytics and chat, once the basics are in place.'],
  ['Inbound Certification', 'inbound', 'The thinking behind attracting customers instead of chasing them.'],
  ['Content Strategy', 'content-strategy', 'A long term content plan built on topic clusters and pillar pages.'],
  ['Video Marketing', 'video-marketing', 'Plan, film, edit and share marketing videos.'],
  ['Digital Advertising Certification', 'digital-advertising', 'Plan paid search and social campaigns and reach the right people.'],
  ['AI for Marketing', 'AI-for-Marketers', 'Use AI for customer insight, content and campaign planning.']]);
add('content-marketing', C, SR, sr, [
  ['Advanced Content Marketing with Brian Dean', 'advanced-content-marketing-course-with-brian-dean/', 'His process for growing a blog, with worksheets.', '20 lessons'],
  ['How to Plan a Magnetic Content Strategy', 'how-to-plan-magnetic-content-strategy/', 'Keywords, trending topics and content quality, step by step.']]);
add('content-marketing', C, AH, ah, [
  ['Content Marketing Course', 'content-marketing-course', 'Ahrefs tutorials arranged into one course.'],
  ['Affiliate Marketing Course for Beginners', 'affiliate-marketing-course', 'Start and grow an affiliate site, without the passive income hype.', '1 hr 49 min, 16 lessons']]);
add('growing-on-x', C, HS, hs, [
  ['Instagram Marketing and Ads', 'instagram-marketing', 'Profile, content, Reels and ads, then how to measure them.'],
  ['YouTube Marketing', 'youtube-marketing', 'Grow a channel with YouTube SEO, analytics and ads.'],
  ['Facebook Ads and Marketing', 'facebook-marketing-training', 'Content, Pages, Groups and ads that lead to sales.']]);
add('portfolio', C, WU, wu, [['21-day design portfolio course', 'courses/21-day-portfolio-course', 'Design and build a full portfolio site in 21 days.']]);
add('ui-foundations', C, HS, hs, [['Growth-Driven Design Certification', 'growth-driven-design', 'Build a website that performs, then keep improving it.']]);
add('ui-foundations', C, 'Figma', 'https://', [
  ['Figma Design for beginners', 'help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025', 'Shapes, text and frames, then auto layout, components and prototyping.'],
  ['Introduction to design systems', 'help.figma.com/hc/en-us/sections/14548397990423-Introduction-to-design-systems', 'Define, build and document a design system.', '200 min, 6 chapters'],
  ['Getting started in design', 'www.figma.com/resource-library/getting-started-in-design/', 'A free way into digital design, in concept and in practice.'],
  ['How to Use Figma for Beginners', 'www.figma.com/community/file/1374466287715065036/how-to-use-figma-for-beginners', 'Learn Figma inside Figma by designing a slide, a website and an app.', '6 levels']]);
add('ui-foundations', C, 'Hack Design', 'https://hackdesign.org/', [['Hack Design', '', 'A free design course by working designers, one lesson a week.', '50+ lessons']]);
add('type-and-colour', C, CV, cv, [
  ['Branding your business', 'branding-design/', 'Name, logo, fonts and voice for a brand that holds together.', '2 hr 38 min, 12 lessons'],
  ['Graphic design essentials', 'graphic-design-essentials/', 'Elements, principles, typography, colour theory and mood boards.', '53 min, 10 lessons'],
  ['Canva essentials', 'canva-essentials/', 'Templates, photos, text and sharing, with a certificate at the end.', '1 hr, 8 lessons']]);
add('css-and-layout', C, 'web.dev', 'https://web.dev/', [
  ['Learn HTML', 'learn/html/', 'A solid overview of HTML, from novice to expert level.'],
  ['Learn Responsive Design', 'learn/design/welcome', 'Layouts, typography and images that work on every screen.'],
  ['Learn Forms', 'learn/forms/', 'Forms that are usable, accessible and secure.'],
  ['Learn Performance', 'learn/performance', 'Why pages load slowly and how to fix it.'],
  ['Learn Images', 'blog/learn-images', 'Formats, compression and responsive images, by Mat Marquis.']]);
add('css-and-layout', C, 'Scrimba', 'https://scrimba.com/', [
  ['Learn HTML and CSS', 'learn-html-and-css-c0p', 'Five projects and over 75 coding challenges for beginners.', '5.7 hr'],
  ['Build a Multi-Page Website with HTML and CSS', 'build-a-space-travel-website-c014', 'Kevin Powell builds a space travel site and a design system with you.', '6.9 hr']]);
add('css-and-layout', C, FCC, 'https://www.freecodecamp.org/learn/', [['Web Design with HTML, CSS, and JavaScript', 'html-css-javascript', 'The current free curriculum, with projects and a certification exam.']]);
add('css-and-layout', C, 'The Odin Project', 'https://www.theodinproject.com/paths/', [['Foundations', 'foundations/courses/foundations', 'Git, HTML, CSS and JavaScript basics, with projects.']]);
add('css-and-layout', C, 'MDN', 'https://developer.mozilla.org/en-US/docs/', [['Learn web development', 'Learn', 'Structured tutorials that take you from beginner to comfortable.']]);
add('css-and-layout', C, 'Microsoft', 'https://microsoft.github.io/', [['Web Development for Beginners', 'Web-Dev-For-Beginners/', 'Twelve weeks of HTML, CSS and JavaScript taught through small projects.', '24 lessons']]);
add('css-and-layout', C, 'Udacity', 'https://www.udacity.com/course/', [['Responsive Web Design Fundamentals', 'responsive-web-design-fundamentals--ud893', 'Sites that look right on every device, made with Google.', '5 lessons']]);
add('accessibility', C, 'web.dev', 'https://web.dev/', [['Learn Accessibility', 'learn/accessibility', 'An evergreen course and reference on accessible sites.']]);
add('webflow', C, WU, wu, [
  ['Ultimate web design course', 'courses/ultimate-web-design-course', 'Over 100 videos, from the basics to CMS and interactions.', '100+ videos'],
  ['Webflow for Marketers', 'courses/webflow-for-marketers', 'Build, edit and publish pages without waiting on a designer.'],
  ['Webflow for Designers', 'learning-paths/webflow-design-basics', 'The official path from planning a site to publishing it.', '6 hr 42 min'],
  ['Webflow visual developer path', 'learning-paths/webflow-visual-developer', 'Site structure, CMS architecture and design systems at scale.']]);
add('startup-ideas', C, 'Pendo and Mind the Product', 'https://www.pendo.io/', [['Product Management Basics', 'product-management-basics-certification/', 'The product manager role and the full product life cycle.', '', 149]]);
add('startup-ideas', C, 'Udacity', 'https://www.udacity.com/course/', [['Product Design', 'product-design--ud509', 'Validate an idea, design the UX and run a Google Design Sprint.']]);
add('building-an-mvp', C, 'Next.js', 'https://nextjs.org/learn/', [['Next.js Foundations', 'dashboard-app', 'Build a full stack dashboard app, chapter by chapter.']]);
add('building-an-mvp', C, 'University of Helsinki', 'https://fullstackopen.com/en/', [['Full Stack Open', 'about/', 'React, Node, testing and databases. Free, with a certificate.']]);
add('building-an-mvp', C, 'Harvard', 'https://cs50.harvard.edu/', [['CS50\u2019s Web Programming with Python and JavaScript', 'web/', 'Nine weeks on designing and shipping web apps.', '9 weeks']]);
add('building-an-mvp', C, 'The Odin Project', 'https://www.theodinproject.com/', [['Full Stack JavaScript path', 'paths', 'Seven free courses that go from zero to full stack.', '7 courses']]);
add('building-an-mvp', C, 'Pendo', 'https://www.pendo.io/', [['Becoming an AI-native Product Manager', 'product-analytics-certification/', 'Research, build and prove impact with AI. No coding background needed.', 'About 1 hr, 29 lessons']]);
add('prompting', C, DL, dl, [
  ['AI Prompting for Everyone', 'ai-prompting-for-everyone', 'Andrew Ng on getting useful results from today\u2019s AI models.', '7 hr, 21 lessons'],
  ['ChatGPT Prompt Engineering for Developers', 'chatgpt-prompt-eng', 'Prompting for building apps, taught with OpenAI.', '1 hr 40 min, 9 lessons']]);
add('prompting', C, AN, an, [['Claude 101', 'claude-101', 'Claude for everyday work: projects, artifacts, skills and research.']]);
add('building-with-ai', C, DL, dl, [['Claude Code: A Highly Agentic Coding Assistant', 'claude-code-a-highly-agentic-coding-assistant', 'Explore, build and refactor codebases with Claude Code. Free during the platform beta.', '2 hr, 10 lessons']]);
add('building-with-ai', C, AN, an, [
  ['Claude Code 101', 'claude-code-101', 'What an AI coding agent is, and the core workflows.', '1.5 hr, 12 lessons'],
  ['Claude Code in Action', 'claude-code-in-action', 'Longer, less supervised sessions you can trust.', '1 hr, 9 lessons'],
  ['Claude Platform 101', 'claude-platform-101', 'Build on the Claude Platform from the ground up, with runnable demos.', '13 lessons'],
  ['Building with the Claude API', 'claude-with-the-anthropic-api', 'Prompting, tool use, RAG and agents through the API.']]);
add('building-with-ai', C, 'Microsoft', 'https://microsoft.github.io/', [
  ['Generative AI for Beginners', 'generative-ai-for-beginners/', 'Everything you need to start building generative AI apps.', '21 lessons'],
  ['AI Agents for Beginners', 'ai-agents-for-beginners/', 'The fundamentals of building AI agents, with working code.', '18 lessons'],
  ['AI for Beginners', 'AI-For-Beginners/', 'A full curriculum on how AI works under the products.']]);

/* ---------- videos ---------- */
add('sales-calls', V, HS, hl, [['Inbound Sales Fundamentals', 'inbound-sales-fundamentals', 'Sell the way people buy. The opening lesson of the certification.']]);
add('sales-calls', V, HS, hs, [['AI for Sales', 'ai-for-sales', 'Use AI to qualify leads and manage deals.', '36 min, 7 videos']]);
add('first-customers', V, 'ProductLed', 'https://productled.com/', [['Product-Led Fundamentals', 'plg-fundamentals', 'Should your product sell itself? A free training by Wes Bush.', '44 min']]);
add('seo', V, HS, hl, [['Website SEO for Beginners', 'enhancing-seo-for-a-website', 'Meta descriptions and the basics of ranking a site.', '27 min, 4 videos'], ['Creating a Digital Presence with Content Marketing and SEO', 'creating-a-digital-presence-with-content-marketing-and-seo', 'Site speed, structure and a content plan that work together.']]);
add('content-marketing', V, HS, hl, [
  ['Digital Marketing Fundamentals', 'digital-marketing-fundamentals', 'Personas, goals and the customer journey.'],
  ['AI for Marketing Campaigns', 'AI-For-Marketing-Campaigns', 'Where AI helps with content, SEO and tracking.'],
  ['Marketing Automation with AI', 'marketing-automation-and-artificial-intelligence', 'What to automate first, and how.', '35 min, 3 videos'],
  ['Developing a Video Marketing Strategy', 'developing-video-marketing-strategy', 'Which videos to make for each stage of the buyer journey.', '58 min, 7 videos']]);
add('growing-on-x', V, HS, hl, [
  ['Building a Successful Instagram Marketing Strategy', 'instagram-marketing-tutorial', 'Bio, links, insights and how the algorithm works.'],
  ['How to Build a Social Media Content Strategy', 'building-a-content-strategy-for-social-media', 'Voice, a content audit and what to post where.'],
  ['How to Develop an Effective Facebook Marketing Strategy', 'how-to-develop-an-effective-facebook-marketing-strategy', 'Get followers and engagement on purpose.', '19 min']]);
add('ui-foundations', V, YC, yc, [
  ['How Stripe Built Their New Website', 'Nz-how-stripe-built-their-new-website', 'Stripe\u2019s head of design walks through the redesign.', '43 min'],
  ['Why Design Matters: Lessons from Stripe, Lyft and Airbnb', 'Lj-why-design-matters-lessons-from-stripe-lyft-and-airbnb', 'Katie Dill on building a design culture from day one.'],
  ['YC\u2019s Head of Design Shows You How To Design With AI', 'So-yc-s-head-of-design-shows-you-how-to-design-with-ai', 'An AI first workflow for products, websites and events.']]);
add('type-and-colour', V, CV, cv, [['Graphic design basics', 'graphic-design-basics-from-the-experts/', 'Typography, colour, alignment and hierarchy in short videos.', '44 min, 12 lessons']]);
add('framer', V, FA, fa, [
  ['Learn the Framer interface', 'lessons/framer-fundamentals-framer-interface', 'The five views, the toolbar and the canvas.'],
  ['Get started with SEO, AEO and accessibility in Framer', 'lessons/framer-seo-introduction', 'Titles, headings, alt text and page settings.'],
  ['Structure for Visibility with SEO in Framer', 'courses/structure-for-visibility-with-seo-in-framer', 'Six short lessons on making a Framer site findable.', '30 min']]);
add('webflow', V, WU, wu + 'videos/', [['21-day portfolio course: Introduction', 'portfolio-course-introduction', 'The kick off for the full portfolio build.'], ['Portfolio Website Part 1', 'portfolio-website-part-1', 'Every step of a responsive, CMS driven portfolio.']]);
add('building-with-ai', V, 'Microsoft Learn', 'https://learn.microsoft.com/en-us/shows/', [
  ['Generative AI for Beginners: the video series', 'generative-ai-for-beginners/', 'The course as 18 short episodes.', '18 episodes'],
  ['AI Agents for Beginners: the video series', 'ai-agents-for-beginners/', 'From concept to code in ten short episodes.', '10 episodes']]);
add('building-with-ai', V, FCC, fcc, [
  ['Build and Deploy an AI SaaS with Paid Subscriptions', 'build-and-deploy-an-ai-saas-with-paid-subscriptions/', 'Next.js, OpenAI, Tailwind and Stripe, start to finish.'],
  ['Code a Full Stack AI-Powered Email SaaS', 'code-a-full-stack-ai-powered-email-saas/', 'An AI email client with payments, deployed on Vercel.', '8.5 hr']]);
add('building-an-mvp', V, FCC, fcc, [
  ['Supabase for Beginners', 'supabase-for-beginners/', 'Auth, realtime data and user roles by building a sales dashboard.', '5 hr'],
  ['Learn Next.js for Scalable Web Apps', 'learn-next-js-tutorial/', 'Build a full stack app from scratch.', '5 hr'],
  ['Build a Full Stack App with Next.js and Strapi', 'build-a-full-stack-app-with-nextjs-and-strapi/', 'Dynamic content, search and forms on Next.js 15.'],
  ['Build a Hotel Management Site with Next.js, Sanity and Tailwind', 'build-and-deploy-a-hotel-management-site/', 'A large project with Stripe payments.', '10 hr'],
  ['Build an E-Commerce Web App with Paystack, Next.js and Supabase', 'build-an-e-commerce-web-app-with-paystack-nextjs-supabase/', 'A full store, from state to deploy.', '8 hr']]);
add('css-and-layout', V, FCC, fcc, [
  ['Learn Tailwind CSS', 'learn-tailwind-css/', 'Flex, grids, layouts and borders with utility classes.', '4 hr'],
  ['Learn React and Tailwind CSS for Front End Development', 'learn-react-and-tailwind-css-for-front-end-development/', 'Components and utility first styling through real projects.']]);

/* ---------- a list of courses is not a course ---------- */
const row = part => { const r = TRACKS.flatMap(t => t.stops.flatMap(s => s.items)).find(r => r[1].includes(part)); if (!r) throw new Error(part); return r; };
for (const u of ['https://web.dev/learn', 'https://university.webflow.com/', 'https://university.webflow.com/courses', 'https://www.framer.com/academy/courses', 'https://anthropic.skilljar.com/']) { const r = TRACKS.flatMap(t => t.stops.flatMap(s => s.items)).find(r => r[1] === u); if (!r) throw new Error(u); r[3] = 'Guide'; }
row('learn-ui-design-fundamentals-with-this-free-one-hour-course')[3] = 'Article';   // the same Scrimba course is already listed
const fluency = row('anthropic.com/learn'); fluency[0] = 'AI Fluency: Framework and Foundations'; fluency[4] = 'Work with AI well and safely. The first course at Anthropic Academy.'; fluency[5] = '4 hr, 14 lessons';

const all = TRACKS.flatMap(t => t.stops.flatMap(s => s.items.map(r => r[1]))); if (new Set(all).size !== all.length) throw new Error('duplicate link: ' + all.filter((u, i) => all.indexOf(u) !== i));
for (const s of TRACKS.flatMap(t => t.stops)) if (s.items.filter(r => r[6]).length !== 1) throw new Error('top pick: ' + s.id);

const rank = r => (r[6] ? 0 : 2) + (r[3] === 'Course' || r[3] === 'Video' ? 0 : 1);
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
let out = text.slice(0, text.indexOf('export const TRACKS')) + 'export const TRACKS: Track[] = [\n';
for (const t of TRACKS) {
  out += `  { id: ${q(t.id)}, name: ${q(t.name)}, color: ${q(t.color)}, cx: ${t.cx}, about: ${q(t.about)}, stops: [\n`;
  for (const s of t.stops) {
    const items = s.items.map((r, i) => [r, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]);
    out += `    { id: ${q(s.id)}, name: ${q(s.name)}, short: ${q(s.short)}, about: ${q(s.about)}, x: ${s.x}, y: ${s.y}, items: [\n` + items.map(r => { const a = r.slice(0, 5).map(q); if (r[5] || r[6] || r[7]) a.push(q(r[5] || '')); if (r[6] || r[7]) a.push(r[6] ? 'true' : 'false'); if (r[7]) a.push(String(r[7])); return `      [${a.join(', ')}],`; }).join('\n') + `\n    ] },\n`;
  }
  out += `  ] },\n`;
}
out += text.slice(text.indexOf('];\nexport const STOPS'));
fs.writeFileSync(file, out);
const items = TRACKS.flatMap(t => t.stops.flatMap(s => s.items)), n = k => items.filter(r => r[3] === k).length;
console.log('added', added, 'skipped', skipped, '| now', items.length, 'resources,', n('Course'), 'courses,', n('Video'), 'videos, $' + n('Course') * 137);
