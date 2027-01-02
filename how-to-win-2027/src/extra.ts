/** Two extra pages that are not courses: where to look for remote work, and where founders spend their time.
 *  Rows are [title, url, source, type, one line on why it is worth opening]. These are places and platforms, never lists of people.
 *  Links were collected from live search results in January 2027. */
export type Link = [title: string, url: string, source: string, kind: string, note: string];
export const EXTRA: Record<string, { label: string; title: string; lead: string; cta: string; items: Link[] }> = {
  jobs: { label: 'Jobs', title: 'Where to find remote work', lead: 'Remote job boards worth checking, plus guides for students and first timers. Most are free to browse.', cta: 'Open', items: [
    ['We Work Remotely', 'https://weworkremotely.com', 'We Work Remotely', 'Job board', 'One of the biggest remote only boards. Strong for design, marketing, support and engineering.'],
    ['Remote OK', 'https://remoteok.com', 'Remote OK', 'Job board', 'High volume and free for job seekers. Use the filters.'],
    ['Remotive', 'https://remotive.com', 'Remotive', 'Job board', 'Hand picked startup roles with an active community and newsletter.'],
    ['Wellfound', 'https://wellfound.com', 'Wellfound', 'Job board', 'Startup jobs, early teams and roles with equity. Formerly AngelList Talent.'],
    ['Remote entry level internships', 'https://builtin.com/jobs/remote/internships/entry-level', 'Built In', 'Job board', 'Remote internships and entry level roles, filtered for you already.'],
    ['Remote.co', 'https://remote.co', 'Remote.co', 'Job board', 'Remote jobs, remote companies and advice on working this way.'],
    ['JustRemote', 'https://justremote.co', 'JustRemote', 'Job board', 'Remote roles in tech, sales, marketing and customer support.'],
    ['Remote internships', 'https://www.flexjobs.com/remote-jobs/internship', 'FlexJobs', 'Job board', 'Screened listings. Note that FlexJobs charges a subscription to apply.'],
    ['How to find entry level remote jobs in 2026', 'https://careers.uw.edu/blog/2026/07/10/how-to-find-entry-level-remote-jobs-in-2026-step-by-step-guide/', 'University of Washington', 'Guide', 'A step by step guide written for students and recent graduates.'],
    ['Top sites for students to find remote jobs', 'https://connections.villanova.edu/blog/2025/10/17/top-sites-for-college-and-university-students-to-find-remote-jobs/', 'Villanova University', 'Guide', 'Which boards are built for students, and why.'],
    ['Students: start working remotely part time', 'https://weworkremotely.com/blog/college-students-ditch-the-free-internships-and-start-working-remotely-part-time-now', 'We Work Remotely', 'Guide', 'The keywords that show an employer is open to people with little experience.'],
  ] },
  founders: { label: 'Founders', title: 'Where to meet founders', lead: 'Designers and builders: this is where founders launch, hire and ask for help. Show up here with good work.', cta: 'Open', items: [
    ['YC Co-Founder Matching', 'https://ycombinator.com/cofounder-matching', 'Y Combinator', 'Platform', 'Free. Make a profile, say what you bring and meet founders looking for a partner.'],
    ['Product Hunt', 'https://www.producthunt.com', 'Product Hunt', 'Community', 'Founders launch here every day. Comment with something useful and you get noticed.'],
    ['Indie Hackers', 'https://www.indiehackers.com', 'Indie Hackers', 'Community', 'Solo founders building in public and asking for feedback on their products.'],
    ['Wellfound', 'https://wellfound.com', 'Wellfound', 'Platform', 'Early stage startups that are hiring their first designers and builders.'],
    ['Design startups funded by Y Combinator', 'https://www.ycombinator.com/companies/industry/design', 'Y Combinator', 'Directory', 'A public directory of funded companies, with a wider startup directory beside it.'],
    ['Where do founders look for designers?', 'https://www.producthunt.com/discussions/where-do-founders-look-to-find-designers-or-design-agencies', 'Product Hunt', 'Discussion', 'Founders answering the question themselves.'],
    ['Meeting cofounders: 27 places to find them', 'https://www.indiehackers.com/post/meeting-cofounders-27-places-to-find-them-s0KsAst4xHOkItrmwLdJ', 'Indie Hackers', 'Guide', 'A long list of places, online and off.'],
    ['6 best websites to find a co-founder', 'https://www.growthmentor.com/blog/websites-to-find-a-co-founder', 'GrowthMentor', 'Guide', 'Each platform with its honest catch.'],
  ] },
};
