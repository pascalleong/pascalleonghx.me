// TablePage: The Architect's Table, 1-on-1 application page.
// Update by hand when a round's 3 seats fill. Never show a round as open that is not.
// No exact price anywhere on the site (Pascal, 2026-11-08). The exact rate shows only on the Tally form after applying.
const CURRENT_ROUND = 1;

const TABLE_OBJECTIONS = [
  { icon: 'fingerprint', q: 'Is this personalized, or a template?', a: 'Personalized. Every audit, plan and project is built on your own units, fees, goals and target market (the employers, clients, or your own customers you want to reach). No two students get the same plan, because no two degrees, goals or markets are the same.' },
  { icon: 'arrows-clockwise', q: 'What if I fall behind?', a: 'If a piece is missing after week 8 and you did your part, we keep working 1-on-1 until it exists, for up to 4 more weeks. Your part is 2 things: attend Session 1, the progress call and Session 2, and send your weekly update in 6 of the 8 weeks.' },
  { icon: 'user-circle', q: 'Do I work with Pascal himself?', a: 'Yes. Every call, reply and review is 1-on-1 with me, never an assistant.' },
];
const TABLE_PIECES = [
  ['Your Capital Burn Rate and Hurdle Rate', "See what each class hour costs you, and drop the hours that don't pay it back."],
  ['A scored Degree Arbitrage audit', 'Know which of The 4 Hidden Assets you are leaving unused.'],
  ['A scored Career Moat audit', 'See your weakest layers, and fix all of them, in priority order.'],
  ['One shipped proof-of-work project on a page you own', 'Send the employers, clients, or your own customers you want a real link to your own work, the work that shows who you are, so you hold a clear spot in their mind that no other applicant holds. 1 project is the minimum. If you have the time, stack 2 or 3, and I guide each one.'],
  ['Your Semester Map and 90-Day Map', 'Know what to do in every semester you have left and in your next 90 days, and keep the momentum going. You keep my full student toolkit (first-principles methods, Mental Models, scorecards, templates, prompts, calculators and AI workflows), plus every new tool I build during your 90 days, so you can run it all without me. During the 8 weeks I reply to any message within 24 hours, and I review your progress at day 30, 60 and 90.'],
];

// Sample timetable from projects/hub-business-model/curriculum/delivery-plan.md §1 and §3 (v2, 2026-12-04). Real days are set with each student in Session 1.
// No call lengths on the site (Pascal, 2026-12-04): calls often run longer.
// Each week: [start of week: call and lessons, during the week: guided work, end of week: what is due]
const TABLE_RHYTHM = [
  ['ph:play-circle-bold', 'Monday', 'New short video lessons from me teach the step before you do it.'],
  ['ph:lightning-bold', 'Tuesday and Thursday', "Today's move: one action for the day, plus one quick recall question, so last week's lesson sticks."],
  ['ph:clipboard-text-bold', 'Friday', 'Your weekly update (done, stuck, next) in about 5 minutes, or a 20-minute call if you prefer. I review it and tell you the next step.'],
  ['ph:chat-circle-dots-bold', 'Any day', 'Message me about anything. I reply within 24 hours.'],
];
const TABLE_WEEKS = [
  ['Session 1 on Zoom: we map your degree, fees and goals, and set your 14-day project', '5 lessons: what every hour costs, your degree as a building, knowing yourself first', 'Run the Burn Rate calculator · set up your Undergraduate OS · write your know-yourself page', 'Due: 01 Capital Burn Rate and Hurdle Rate'],
  ['', '4 lessons: mapping your units with AI, running assignments with an AI stack, the 5 kinds of resources your university gives you, proof of work', 'Map your units with AI · run one real assignment through your AI stack · put your first project live, with a 60-second video update', 'Quick win: your first project is live'],
  ['', '3 lessons: reaching decision-makers, recall that lasts, choosing where to compete', 'Write your first message to a decision-maker, checked by me · score 10 real job posts for one path', 'Due: 02 Degree Arbitrage audit'],
  ['Progress call on Zoom: we choose your path, and you practise defending your work to a recruiter', '5 lessons: career capital, your options, sizing a big decision, Plan A, B and Z, your route in', 'Score your career capital · set Plan A, B and Z · draw your career route', 'Due: 03 Career Moat audit'],
  ['', '5 lessons: picking units, placing them across semesters, cutting low-value work (ROI triage)', 'Guided build week: rank your electives · triage this semester · send 5 messages to people a step ahead of you', 'Guided build week: I check every step'],
  ['', '4 lessons: your semester plan, checking your claims, choosing one clear label', 'Guided build week: plan every semester you have left · check every claim on your CV · pick the one label people remember you by', 'Due: 05 Semester Map'],
  ['', '4 lessons: your name stack, your first 3 people, finishing proof that gets seen', 'Guided build week: finish your proof page for your target companies · line up your first 3 people', 'Due: 04 Proof-of-work project, shipped'],
  ['Session 2 on Zoom: you show what you built, see your before and after, and we build your 90-Day Map together', '3 lessons: your 90 days, handing repeat work to AI agents, one weekly review that runs your whole toolkit', 'Hand one repeat task to an AI agent · run your first weekly review', 'Due: 05 90-Day Map'],
];
const TABLE_AFTER = [
  ['Day 30', '30-Day Progress Review: early wins, obstacles and next steps'],
  ['Day 60', '60-Day Progress Review: refine the strategy and keep the momentum'],
  ['Day 90', '90-Day Progress Review: check the outcomes and plan your next phase'],
];
const TABLE_PERKS = [
  '30-Day, 60-Day and 90-Day Progress Reviews after the 8 weeks',
  'The recording of every Zoom call we have, including any 20-minute weekly calls, yours to keep (recorded only with your OK)',
  'My full student toolkit and every recorded lesson, plus every new tool I build during your 90 days',
];

const TABLE_FAQ = [
  { q: 'How much does it cost?', a: "Round 1 is the founding round: 80% off the full rate. Each round has only 3 seats. When a round fills, the next one opens at 60% off, then 40%, then 20%, then the full rate. You see your exact rate right after you apply. The application form is free, and sending it does not mean you are accepted: we first talk it through on a free 20-minute call or on WhatsApp, and you pay only after we both agree it fits. Whatever round you join in, your rate stays locked for any renewal." },
  { q: 'What happens before I pay?', a: [
    'We talk first, in a free 20-minute call or on WhatsApp. I look at your situation, your goals, your course and unit selection, and your timing.',
    'If the 1-on-1 suits you, you have my full commitment for the 8 weeks and the 90 days after. If it will not give you full value, I will tell you straight, and I will not take your money. Nothing is charged, and there is no pressure to join. I value your time, my time and your money.',
  ] },
  { q: 'What if I change my mind?', a: "Cancel any time before Session 1 and you get a full refund. You do not need to give a reason. Once Session 1 starts, the fee is non-refundable, because Session 1 is where we design your academic and projected career blueprint, and the rest of the 8 weeks is built on it. The full rules are on the Refund Policy page." },
  { q: 'How long does it take?', a: '8 weeks of 1-on-1 work, plus 90 days of follow-up support, with progress reviews at day 30, 60 and 90.' },
];
// Authority section. Facts from pascal-story (04-proof, 01-facts, ST08, ST31, ST33); the About page holds the full record.
const TABLE_WHY = [
  ['A system built and tested on my own degree.', 'Degree Arbitrage and the Career Moat are one system I built: Degree Arbitrage is the method, and the Career Moat is the result. I tested its numbers on my own degree for a few years, starting with one: RM208, what 1 class hour cost me before my scholarship. You will not find this system anywhere else, and you run the same numbers in your own currency (₹, RM, US$ or any other).'],
  ['Ranked 1st in the business stream at Monash University Foundation Year, and 1st in the Pure Science stream in my final year of high school.', 'Two different streams, two different schools, the same result: when I commit to a game, I learn it to the top. So I know the grade game from the top, and what it costs: 12+ hours a day, Sundays included, for a rank that moved my career almost nowhere. In my final year of high school I was also Co-Curricular Student of the Year. Remember, grades count only as 1 asset out of 4.'],
  ['Secured 10+ Web3 sponsors and strategic partners as the founding Head of Public Relations at the Monash Blockchain Club.', 'I proposed the role to the club president, then led the team that reached founders and C-suite executives. That taught me what decision-makers look for, and how a student title opens their door. You learn to use yours while it lasts.'],
  ['Ranked 3rd at my real estate agency as a part-timer, against full-time agents: RM1.5M in property deals closed while I studied full-time.', 'I did it in my foundation year, next to a full-time timetable, by planning every hour of a 12-hour day. Closing a deal taught me how a person decides to say yes. Later I interned at an AI agent startup (October to December 2025) in marketing and business development. I use both to aim your work at the employers, clients, or your own customers you want, so they say yes to you.'],
  ['Ran a freelance digital marketing project while studying Digital Marketing and Finance at Monash.', 'My focus is strategy: how anyone, in any field, gets their work seen by the right people. Your proof-of-work project needs the same, so it lands in front of the people who can say yes.'],
  ['Certified in coaching, on purpose.', <>I did not want "coach" to be a word I just gave myself, so I trained and got certified:<ul style={{ margin: '10px 0 10px', paddingLeft: 20, color: 'var(--fg)' }}><li>Goodwill Career Coach and Navigator Professional Certificate</li><li>Microsoft Leadership Coaching and Mentoring using AI Professional Certificate</li></ul>So you can start with peace of mind. Every session works toward one outcome, the 5 pieces of work you leave with. If a piece is missing after week 8 and you did your part, we keep working 1-on-1 until it exists, for up to 4 more weeks.</>],
];
const TableWhy = () => (
  <section style={{ padding: '120px 32px 0', maxWidth: 1000, margin: '0 auto' }}>
    <SectionHead eyebrow="WHY WORK WITH ME" title="What I bring to your table." />
    <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column' }}>
      {TABLE_WHY.map(([h, b], i) => (
        <Reveal key={h} delay={i * 60}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'baseline', padding: '22px 0', borderTop: '1px solid var(--border)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent)', flexShrink: 0 }}>0{i + 1}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.015em', color: 'var(--fg)', lineHeight: 1.25 }}>{h}</div>
              <div style={{ fontSize: 15.5, lineHeight: 1.55, color: 'var(--fg-muted)', marginTop: 6, maxWidth: '68ch' }}>{b}</div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
    <Reveal delay={320}>
      <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '20px 0 0', maxWidth: '62ch' }}>I graduated in July 2026, so you learn from someone who sat where you sit a few months ago. That is not a small thing: I know your current situation, the current education landscape, and the current job market being disrupted by AI, first-hand, from the student side and now from the fresh-grad side. My track record is above; the rest of the proof is the students I help, and that number starts with you.</p>
      <a href="#/about" onClick={(e) => { e.preventDefault(); window.PL_NAV && window.PL_NAV('about'); }} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, marginTop: 8, color: 'var(--accent)', fontWeight: 700, fontSize: 15.5, textDecoration: 'none' }}>More About Me<iconify-icon icon="ph:arrow-right-bold" width="16"></iconify-icon></a>
    </Reveal>
  </section>
);
const tableMono = { fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' };

const useWide = (q = '(min-width: 768px)') => {
  const [wide, setWide] = React.useState(() => window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q), f = () => setWide(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return wide;
};

const TableChip = ({ kind, children }) => {
  const due = kind === 'due';
  return <div style={{ fontSize: 12.5, lineHeight: 1.35, fontWeight: due ? 600 : 500, color: due ? 'var(--accent)' : 'var(--fg)', background: due ? 'var(--accent-soft)' : 'var(--bg-elevated, var(--bg-card))', border: '1px solid ' + (due ? 'var(--accent)' : 'var(--border-strong)'), borderRadius: 'var(--radius-md)', padding: '8px 9px' }}>{children}</div>;
};

const TableTimetable = () => {
  const wide = useWide('(min-width: 900px)');
  const cols = '64px minmax(0, 1.25fr) minmax(0, 1.25fr) minmax(0, 0.8fr)';
  const head = ['Start of the week', 'During the week, with my guidance', 'End of the week'];
  const Cell = ({ call, lessons }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {call && <TableChip kind="call">{call}</TableChip>}
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 13.5, lineHeight: 1.45, color: 'var(--fg-muted)' }}><iconify-icon icon="ph:play-circle-bold" width="16" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}></iconify-icon><span>{lessons}</span></div>
    </div>
  );
  const work = { fontSize: 13.5, lineHeight: 1.5, color: 'var(--fg)' };
  return (
    <section style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
      <SectionHead eyebrow="THE TIMETABLE" title="Your 8 weeks, then 90 days, week by week." />
      <Reveal delay={80}>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '20px 0 0', maxWidth: '62ch' }}>A sample layout. In Session 1 we set your real days around your classes. You hear from me several times every week, every step comes with a short video lesson and my guidance, and my full toolkit is open to you from day 1.</p>
      </Reveal>
      <Reveal delay={100}>
        <style>{'.pl-rhythm{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}@media (max-width:899px){.pl-rhythm{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:559px){.pl-rhythm{grid-template-columns:minmax(0,1fr)}}'}</style>
        <div className="pl-rhythm" data-mobile-layout="" style={{ marginTop: 28 }}>
          {TABLE_RHYTHM.map(([icon, when, what]) => (
            <div key={when} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '16px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><iconify-icon icon={icon} width="18" style={{ color: 'var(--accent)' }}></iconify-icon><span style={{ ...tableMono, fontSize: 10.5, color: 'var(--accent)' }}>Every week · {when}</span></div>
              <div style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--fg)' }}>{what}</div>
            </div>
          ))}
        </div>
      </Reveal>
      {wide ? (
        <Reveal delay={120}>
          <div role="table" aria-label="8-week timetable" style={{ marginTop: 20, border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <div role="row" style={{ display: 'grid', gridTemplateColumns: cols, background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }} data-mobile-layout="">
              <div role="columnheader" style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', padding: '12px 12px' }}>Week</div>
              {head.map((d) => <div key={d} role="columnheader" style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', padding: '12px 12px', borderLeft: '1px solid var(--border)' }}>{d}</div>)}
            </div>
            {TABLE_WEEKS.map(([call, lessons, task, due], i) => (
              <div key={i} role="row" data-mobile-layout="" style={{ display: 'grid', gridTemplateColumns: cols, borderTop: i ? '1px solid var(--border)' : 'none', alignItems: 'stretch' }}>
                <div role="rowheader" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--fg)', padding: '14px 12px' }}>W{i + 1}</div>
                <div role="cell" style={{ padding: 10, borderLeft: '1px solid var(--border)' }}><Cell call={call} lessons={lessons} /></div>
                <div role="cell" style={{ padding: 10, borderLeft: '1px solid var(--border)', ...work }}>{task}</div>
                <div role="cell" style={{ padding: 10, borderLeft: '1px solid var(--border)' }}><TableChip kind={/^Due/.test(due) ? 'due' : 'build'}>{due}</TableChip></div>
              </div>
            ))}
          </div>
        </Reveal>
      ) : (
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {TABLE_WEEKS.map(([call, lessons, task, due], i) => (
            <Reveal key={i} delay={i * 30}>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '16px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--fg)' }}>Week {i + 1}</div>
                <Cell call={call} lessons={lessons} />
                <div style={work}>{task}</div>
                <TableChip kind={/^Due/.test(due) ? 'due' : 'build'}>{due}</TableChip>
              </div>
            </Reveal>
          ))}
        </div>
      )}
      <Reveal delay={160}>
        <div style={{ marginTop: 20, background: 'var(--bg-card)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-lg)', padding: '22px 22px' }}>
          <div style={{ ...tableMono, color: 'var(--accent)', marginBottom: 14 }}>Week 9 onward · your 90 days</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {TABLE_AFTER.map(([d, t], i) => (
              <div key={d} style={{ display: 'flex', gap: 16, alignItems: 'baseline', padding: '12px 0', borderTop: i ? '1px solid var(--border)' : 'none' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', flexShrink: 0, minWidth: 56 }}>{d}</span>
                <span style={{ fontSize: 15.5, lineHeight: 1.5, color: 'var(--fg)' }}>{t}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '12px 0 0', maxWidth: '62ch' }}>You run your Semester Map and 90-Day Map with my toolkit. At day 30, 60 and 90 I review your progress, in writing or on a recorded reply by default.</p>
        </div>
      </Reveal>
    </section>
  );
};

const TableFounding = () => (
  <section id="founding-rate" style={{ padding: '120px 32px 0', maxWidth: 1000, margin: '0 auto' }}>
    <Reveal>
      <div className="chosen-glow" style={{ background: 'var(--bg-card)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-xl)', padding: 'clamp(26px, 4vw, 44px)' }}>
        <style>{'.pl-ladder{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}@media (max-width: 767px){.pl-ladder{grid-template-columns:repeat(2,minmax(0,1fr))}}'}</style>
        <div style={{ ...tableMono, color: 'var(--accent)', marginBottom: 14 }}>How the founding rate works</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap', marginBottom: 18 }}>
          <span className="text-glow" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(56px, 9vw, 104px)', letterSpacing: '-0.05em', lineHeight: 0.95, color: 'var(--accent)' }}>80% off</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(18px, 2.2vw, 24px)', color: 'var(--fg)', lineHeight: 1.2 }}>the full rate, in the founding round</span>
        </div>
        <p style={{ fontSize: 16.5, lineHeight: 1.65, color: 'var(--fg)', margin: '0 0 14px', maxWidth: '62ch' }}>The Architect's Table is new, and I want to build it with my first students. You get the full 8 weeks and every piece of work at the lowest rate it will ever have. In return, I ask for honest feedback and, if it helped you, your story. Your feedback tells me what to keep and what to fix, so the next student gets a better version because of you.</p>
        <p style={{ fontSize: 16.5, lineHeight: 1.65, color: 'var(--fg)', fontWeight: 700, margin: 0 }}>Each round has only 3 seats.</p>
        <div className="pl-ladder" style={{ margin: '24px 0 24px' }}>
          {['Round 1 · 80% off', 'Round 2 · 60% off', 'Round 3 · 40% off', 'Round 4 · 20% off', 'Then · Full rate'].map((l, i) => {
            const n = i + 1, open = n === CURRENT_ROUND, filled = n < CURRENT_ROUND;
            return (
              <div key={l} style={{ border: '1px solid ' + (open ? 'var(--accent)' : 'var(--border)'), background: open ? 'var(--accent-soft)' : 'transparent', borderRadius: 'var(--radius-md)', padding: '14px 14px', opacity: open || filled ? 1 : 0.55 }}>
                <div style={{ fontWeight: 700, fontSize: 14.5, color: open ? 'var(--fg)' : 'var(--fg-muted)', lineHeight: 1.35 }}>{l}</div>
                <div style={{ ...tableMono, fontSize: 10, marginTop: 8, minHeight: 14, color: open ? 'var(--accent)' : 'var(--fg-muted)' }}>{open ? 'Open now' : filled ? 'Filled' : ''}</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...tableMono, color: 'var(--fg)', marginBottom: 12 }}>On top of the founding rate, you also get</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
          {TABLE_PERKS.map((p) => (
            <div key={p} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <iconify-icon icon="ph:gift-bold" width="18" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}></iconify-icon>
              <span style={{ fontSize: 15.5, lineHeight: 1.55, color: 'var(--fg)' }}>{p}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--fg-muted)', margin: '0 0 26px', maxWidth: '62ch' }}>A round opens only when the one before it fills, and the rate you join at stays locked for any renewal. The application form is free, and you see your exact rate right after you apply. Sending it does not mean you are accepted: we first talk it through on a free 20-minute call or on WhatsApp, and you pay only after we both agree it fits. If it will not give you full value, I tell you, and you pay nothing.</p>
        <PLButton href={PL_LINKS.apply}>Apply For 1-on-1 With Pascal</PLButton>
      </div>
    </Reveal>
  </section>
);

const TableFor = () => {
  const card = { height: '100%', boxSizing: 'border-box', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '28px 26px' };
  const li = { display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 16.5, lineHeight: 1.6, color: 'var(--fg)' };
  const FOR = [
    "You're doing everything right on paper (good grades, full timetable), and you still can't answer one question: why would an employer pick you over the next 10,000 applicants?",
    "Your grades are average, or slipping, and you're not sure where your degree is taking you.",
    'Internship or job applications start within 6 months, and you have no proof of work to show yet.',
    "You're already doing well, and you know it. You still want more: you suspect you're extracting maybe half the value your degree could give, and you want the other half before the semesters run out. If that is you, you are exactly the student I built this for.",
  ];
  const NOT = [
    'Anyone who wants a job guaranteed (nobody can honestly promise one).',
    "Anyone who wants me to do the work for them (we work as a team: I run the audits, build the plan and set up the systems with you, and you carry them out between sessions. If you skip that part, progress stops, and no plan can do it for you. Your part includes watching the short recorded lessons before each step).",
    'Graduates who have already finished (you need at least one semester left for me to deliver max value to you).',
  ];
  return (
    <section style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
      <SectionHead eyebrow="WHO IT'S FOR" title="Built for Year 2 to 5 and final-semester students." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16, marginTop: 32 }}>
        <Reveal>
          <div style={card}>
            <div style={{ ...tableMono, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}><iconify-icon icon="ph:check-bold" width="16"></iconify-icon>For you if any of these fit</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {FOR.map((t) => <div key={t} style={li}><span aria-hidden style={{ color: 'var(--accent)', flexShrink: 0 }}>•</span><span>{t}</span></div>)}
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg)', fontWeight: 600, margin: '20px 0 10px' }}>Every semester without an answer costs you not only a full semester of fees, but also your time, effort, opportunity cost and everything else that semester could have built.</p>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg-muted)', margin: 0 }}>In 8 weeks you leave with 5 pieces of work that answer it, built on your own degree.</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div style={card}>
            <div style={{ ...tableMono, color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}><iconify-icon icon="ph:x-bold" width="16"></iconify-icon>Not for</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {NOT.map((t) => <div key={t} style={li}><span aria-hidden style={{ color: 'var(--fg-muted)', flexShrink: 0 }}>•</span><span>{t}</span></div>)}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const TABLE_PROMISES = [
  ["Extracting Maximum Value from your degree's 4 Hidden Assets", 'pieces 01 and 02'],
  ['Architecting every semester left with intention', 'piece 05'],
  ['Identifying the career paths you can realistically win in', 'piece 03'],
  ['Positioning yourself for the companies you want to work for', 'piece 04'],
];
const TablePromises = () => (
  <section style={{ padding: '120px 32px 0', maxWidth: 1000, margin: '0 auto' }}>
    <SectionHead eyebrow="THE 4 PROMISES" title="Built to give you clarity and certainty on:" />
    <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column' }}>
      {TABLE_PROMISES.map(([p, by], i) => (
        <Reveal key={p} delay={i * 60}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'baseline', padding: '22px 0', borderTop: '1px solid var(--border)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent)', flexShrink: 0 }}>{i + 1}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.015em', color: 'var(--fg)', lineHeight: 1.25 }}>{p}</div>
              <div style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', marginTop: 8 }}>Delivered in {by}</div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
    <Reveal delay={260}>
      <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '20px 0 0', maxWidth: '62ch' }}>The 4 Hidden Assets are the 4 parts bundled into every degree at one price: Credential, Knowledge, Status and Infrastructure. Across all 4 you get 3 returns: time back, money back, and more from every hour. The Undergraduate OS gives you all 3: my toolkit (templates, calculators, prompts and AI workflows) and the recorded lessons, yours to keep.</p>
    </Reveal>
  </section>
);

const TablePage = () => (
  <>
    {/* Hero follows the newsletter page pattern (Pascal, 2026-12-05): centered, eyebrow → headline → description → bonus → CTA → italic P.S. The Apply CTA sits above the fold. */}
    <section className="dot-bg" style={{ padding: '72px 24px 0' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <Reveal delay={60}><div style={{ ...tableMono, fontSize: 12, color: 'var(--accent)', marginBottom: 22, letterSpacing: '0.16em' }}>The Architect's Table · 1-on-1 With Pascal</div></Reveal>
        <Reveal delay={120}><h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(34px, 5.4vw, 56px)', letterSpacing: '-0.04em', lineHeight: 1.08, margin: '0 0 30px', color: 'var(--fg)', textWrap: 'balance' }}>Get maximum ROI from your degree. <span style={{ color: 'var(--accent)' }}>Most graduates never will.</span></h1></Reveal>
        <Reveal delay={180}><p style={{ fontSize: 19, lineHeight: 1.7, color: 'var(--fg-muted)', margin: '0 auto 34px', maxWidth: '52ch' }}>In 8 weeks, 1-on-1, we build your Career Moat before you graduate: the unfair advantage only you hold, built on your own units, goals and target market (the employers, clients, or your own customers you want to reach).</p></Reveal>
        <Reveal delay={240}><div style={{ display: 'flex', justifyContent: 'center' }}><PLButton href={PL_LINKS.apply}>Apply For 1-on-1 With Pascal</PLButton></div></Reveal>
        <Reveal delay={270}><div style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', marginTop: 20, lineHeight: 1.7 }}>By application only · Free fit call before you pay · Each round has only 3 seats</div></Reveal>
        <Reveal delay={300}><div style={{ marginTop: 26, fontStyle: 'italic', fontSize: 14.5, lineHeight: 1.7, color: 'var(--fg-muted)' }}>P.S. Founding round is open: <span style={{ color: 'var(--accent)', fontWeight: 600 }}>80% off</span> the full rate. When these 3 seats fill, the next round opens at 60% off, and this rate does not come back.</div></Reveal>
      </div>
      <div style={{ maxWidth: 1100, margin: '56px auto 0' }}>
        <Reveal delay={200}>
          <div className="chosen-glow" style={{ background: 'var(--bg-card)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-xl)', padding: 'clamp(14px, 2.4vw, 28px)' }}>
            <DABlueprint />
            <div style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', marginTop: 14, lineHeight: 1.6 }}>The Degree Arbitrage Blueprint: the system we build on your degree</div>
          </div>
        </Reveal>
      </div>
      <div style={{ maxWidth: 1100, margin: '48px auto 0', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
        {TABLE_OBJECTIONS.map((o, i) => (
          <Reveal key={o.q} delay={i * 70}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '20px 0', borderTop: '1px solid var(--border)' }}>
              <iconify-icon icon={`ph:${o.icon}-bold`} width="20" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}></iconify-icon>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15.5, color: 'var(--fg)', marginBottom: 6 }}>{o.q}</div>
                <div style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--fg-muted)' }}>{o.a}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
    <ProblemSection variant="short" />
    <TableFor />
    <TablePromises />
    <section style={{ padding: '120px 32px 0', maxWidth: 1000, margin: '0 auto' }}>
      <SectionHead eyebrow="THE 5 PIECES" title="8 weeks. 5 pieces of work. All built on your degree." />
      <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column' }}>
        {TABLE_PIECES.map(([n, s], i) => (
          <Reveal key={n} delay={i * 60}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'baseline', padding: '22px 0', borderTop: '1px solid var(--border)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent)', flexShrink: 0 }}>0{i + 1}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.015em', color: 'var(--fg)', lineHeight: 1.25 }}>{n}</div>
                <div style={{ fontSize: 15.5, lineHeight: 1.55, color: 'var(--fg-muted)', marginTop: 6, maxWidth: '68ch' }}><span style={{ color: 'var(--fg)', fontWeight: 600 }}>So you can:</span> {s}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
    <TableTimetable />
    {/* Proof section hidden for now; restore later, with written consent:
    <section style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
      <SectionHead eyebrow="Proof" title="Results from the first students." />
    </section>
    */}
    <TableFounding />
    <section style={{ padding: '80px 32px 0', maxWidth: 820, margin: '0 auto' }}>
      <Reveal>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '28px 26px' }}>
          <div style={{ ...tableMono, color: 'var(--accent)', marginBottom: 14 }}>MY PROMISES TO YOU</div>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--fg)', margin: '0 0 12px' }}><span style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', display: 'block', marginBottom: 4 }}>Before you pay</span>If the 1-on-1 will not give you full value, I tell you on the fit call, and I do not take your money.</p>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--fg)', margin: '0 0 12px' }}><span style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', display: 'block', marginBottom: 4 }}>Before Session 1</span>Cancel for any reason and you get a full refund.</p>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--fg)', margin: '0 0 12px' }}><span style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', display: 'block', marginBottom: 4 }}>How I reply</span>During the 8 weeks I reply to any message within 24 hours, and to every weekly update with a written or recorded review.</p>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--fg)', margin: 0 }}><span style={{ ...tableMono, fontSize: 10.5, color: 'var(--fg-muted)', display: 'block', marginBottom: 4 }}>The guarantee</span>If a piece is missing after week 8 and you did your part, we keep working 1-on-1 until it exists, for up to 4 more weeks. Your part: attend Session 1, the progress call and Session 2, and send your weekly update in 6 of the 8 weeks.</p>
        </div>
      </Reveal>
    </section>
    <TableWhy />
    <FAQBlock items={TABLE_FAQ} />
    <CTAPanel><PLButton href={PL_LINKS.apply}>Apply For 1-on-1 With Pascal</PLButton></CTAPanel>
  </>
);

Object.assign(window, { TablePage });
