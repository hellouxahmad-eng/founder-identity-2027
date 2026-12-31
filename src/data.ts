/** Questions, identities, weighted scoring, tie breaks and the personalised line. No DOM in this file. */
export type Id = 'visionary' | 'architect' | 'perfectionist' | 'rebel' | 'operator' | 'explorer' | 'storyteller' | 'builder';
export const ORDER: Id[] = ['visionary', 'architect', 'perfectionist', 'rebel', 'operator', 'explorer', 'storyteller', 'builder'];

export interface Identity { id: Id; n: string; name: string; desc: string; strength: string; blind: string; focus: string; because: string; bg: string; fg: string; accent: string; face: 'serif-i' | 'serif' | 'wide' | 'narrow' | 'sans'; }
export const IDENTITIES: Record<Id, Identity> = {
  visionary: { id: 'visionary', n: '01', name: 'The Visionary', desc: 'You see possibilities where others see limitations.', strength: 'Recognizing opportunities before others.', blind: 'Execution.', focus: 'Turn more ideas into reality.', because: 'You tend to see the thing before it exists.', bg: '#0a0a0d', fg: '#f1ecdf', accent: '#c8ff2e', face: 'serif-i' },
  architect: { id: 'architect', n: '02', name: 'The Architect', desc: "You don't just build products. You build systems.", strength: 'Strategic systems thinking.', blind: 'Overengineering.', focus: 'Build only what matters.', because: 'You think in structures, not single features.', bg: '#e9e5db', fg: '#111113', accent: '#111113', face: 'sans' },
  perfectionist: { id: 'perfectionist', n: '03', name: 'The Perfectionist', desc: 'You notice the details everyone else overlooks.', strength: 'Exceptional attention to detail.', blind: 'Waiting too long to launch.', focus: 'Progress over perfection.', because: 'For you the last five percent is the work.', bg: '#efe8da', fg: '#1b1814', accent: '#b5523a', face: 'serif' },
  rebel: { id: 'rebel', n: '04', name: 'The Rebel', desc: 'You were never interested in following the rules.', strength: 'Challenging conventional thinking.', blind: 'Rejecting useful advice.', focus: 'Give your unconventional ideas direction.', because: 'The expected answer bores you.', bg: '#c8ff2e', fg: '#0a0a0d', accent: '#ff3b1f', face: 'wide' },
  operator: { id: 'operator', n: '05', name: 'The Operator', desc: 'You turn complicated ideas into things that actually work.', strength: 'Efficient execution.', blind: 'Losing sight of the bigger picture.', focus: 'Make space for strategic thinking.', because: 'You care that it runs, every day.', bg: '#ebe6da', fg: '#0d0d0f', accent: '#ff5a1f', face: 'narrow' },
  explorer: { id: 'explorer', n: '06', name: 'The Explorer', desc: "You find opportunities by going where others haven't.", strength: 'Curiosity and adaptability.', blind: 'Constantly changing direction.', focus: 'Commit to one meaningful opportunity.', because: 'You would rather find a new route than repeat one.', bg: '#123f3b', fg: '#ece2c8', accent: '#ff8a3d', face: 'serif' },
  storyteller: { id: 'storyteller', n: '07', name: 'The Storyteller', desc: "You make people believe in things that don't exist yet.", strength: 'Communication and emotional connection.', blind: 'Prioritizing narrative over substance.', focus: 'Match your story with execution.', because: 'You reach for people before you reach for features.', bg: '#f2e2d2', fg: '#1c1a3a', accent: '#c2362b', face: 'serif-i' },
  builder: { id: 'builder', n: '08', name: 'The Builder', desc: "While everyone else is talking, you're making things happen.", strength: 'Turning ideas into reality.', blind: 'Building before validating.', focus: 'Solve the right problem.', because: 'Your first instinct is to make it real.', bg: '#ffcf1a', fg: '#0b0b0d', accent: '#2540ff', face: 'wide' },
};

type W = Partial<Record<Id, number>>;
export interface Option { text: string; echo: string; w: W; }
export interface Question { q: string; options: Option[]; }
/** Every answer feeds several identities with different weights. `echo` is how the answer is quoted back in the result. */
export const QUESTIONS: Question[] = [
  { q: 'You have a completely free Monday. What are you most likely to do?', options: [
    { text: 'Sketch out a completely new product.', echo: 'would spend a free Monday sketching something new', w: { visionary: 3, explorer: 2, builder: 1 } },
    { text: 'Improve an existing feature.', echo: 'would spend a free Monday improving what already exists', w: { perfectionist: 3, operator: 1, architect: 2 } },
    { text: 'Talk to potential customers.', echo: 'would spend a free Monday talking to customers', w: { storyteller: 3, operator: 2, explorer: 1 } },
    { text: 'Publish something and see what happens.', echo: 'would spend a free Monday publishing something to see what happens', w: { rebel: 2, builder: 2, storyteller: 1, explorer: 1 } } ] },
  { q: 'What frustrates you the most?', options: [
    { text: 'Great ideas that never get executed.', echo: "can't stand great ideas that never get executed", w: { builder: 3, operator: 2 } },
    { text: 'Poorly designed products.', echo: "can't stand poorly designed products", w: { perfectionist: 3, architect: 2 } },
    { text: 'Slow growth.', echo: "can't stand slow growth", w: { operator: 3, storyteller: 2, builder: 1 } },
    { text: 'People following conventional thinking.', echo: "can't stand conventional thinking", w: { rebel: 3, visionary: 2, explorer: 1 } } ] },
  { q: "Your product isn't getting traction. What's your first move?", options: [
    { text: 'Reconsider the positioning.', echo: 'rethink the positioning when traction stalls', w: { storyteller: 3, visionary: 2 } },
    { text: 'Analyze the data.', echo: 'go to the data when traction stalls', w: { architect: 3, operator: 2 } },
    { text: 'Build a better version.', echo: 'build a better version when traction stalls', w: { builder: 2, perfectionist: 3 } },
    { text: 'Try something nobody expects.', echo: 'try what nobody expects when traction stalls', w: { rebel: 3, explorer: 3 } } ] },
  { q: 'What makes you most proud?', options: [
    { text: 'Creating something original.', echo: 'are proudest of making something original', w: { visionary: 3, rebel: 2, perfectionist: 1 } },
    { text: 'Building a system that works.', echo: 'are proudest of a system that works', w: { architect: 3, operator: 2 } },
    { text: 'Bringing people together.', echo: 'are proudest of bringing people together', w: { storyteller: 3, explorer: 1 } },
    { text: 'Turning an idea into a real business.', echo: 'are proudest of turning an idea into a real business', w: { builder: 3, operator: 2 } } ] },
  { q: 'Which weakness sounds most familiar?', options: [
    { text: 'Starting too many things.', echo: 'admit to starting too many things', w: { explorer: 3, visionary: 2 } },
    { text: 'Spending too long perfecting details.', echo: 'admit to polishing details for too long', w: { perfectionist: 3, architect: 1 } },
    { text: 'Trying to do everything myself.', echo: 'admit to doing everything yourself', w: { operator: 3, builder: 2, architect: 1 } },
    { text: 'Moving too quickly without a clear plan.', echo: 'admit to moving fast without a plan', w: { rebel: 2, builder: 2, explorer: 1 } } ] },
  { q: 'What do you want most from 2027?', options: [
    { text: 'Build something meaningful.', echo: 'want 2027 to mean something', w: { visionary: 3, storyteller: 2 } },
    { text: 'Grow something sustainable.', echo: 'want 2027 to be the year of sustainable growth', w: { operator: 2, architect: 3 } },
    { text: 'Make a bold creative breakthrough.', echo: 'want a bold creative breakthrough in 2027', w: { rebel: 3, visionary: 1, explorer: 2 } },
    { text: "Finally ship the thing I've been planning.", echo: 'want to finally ship in 2027', w: { perfectionist: 2, builder: 3 } } ] },
];

export function totals(answers: number[]): Record<Id, number> {
  const t = Object.fromEntries(ORDER.map(i => [i, 0])) as Record<Id, number>;
  answers.forEach((a, q) => { const w = QUESTIONS[q]?.options[a]?.w; if (w) for (const k in w) t[k as Id] += w[k as Id]!; });
  return t;
}
/**
 * Highest total wins. Ties are settled the same way every time: walk back from the last question
 * and prefer the tied identity that question's answer weighted highest; if that never separates
 * them, fall back to the fixed identity order.
 */
export function score(answers: number[]): { id: Id; totals: Record<Id, number> } {
  const t = totals(answers), top = Math.max(...ORDER.map(i => t[i])); let tied = ORDER.filter(i => t[i] === top);
  for (let q = answers.length - 1; q >= 0 && tied.length > 1; q--) {
    const w = QUESTIONS[q].options[answers[q]]?.w || {}, best = Math.max(...tied.map(i => w[i] || 0));
    if (best > 0) tied = tied.filter(i => (w[i] || 0) === best);
  }
  return { id: tied[0], totals: t };
}
/** Two of the person's own answers, the ones that pushed hardest toward their result, quoted back. */
export function explain(answers: number[], id: Id): string {
  const ranked = answers.map((a, q) => ({ q, w: QUESTIONS[q].options[a]?.w[id] || 0, echo: QUESTIONS[q].options[a]?.echo || '' })).filter(x => x.w > 0).sort((a, b) => b.w - a.w || a.q - b.q).slice(0, 2).sort((a, b) => a.q - b.q);
  if (!ranked.length) return IDENTITIES[id].because;
  return `You ${ranked.map(r => r.echo).join(', and you ')}. ${IDENTITIES[id].because}`;
}
