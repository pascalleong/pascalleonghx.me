// Extras — About, the interactive Career-Moat tools (live calculator + tool spaces), and FAQ.

/* ---- About Pascal ---- */
const PROOF = [['#1', 'Business stream, Monash University Foundation Year'], ['#1', 'Pure Science stream, final year of high school'], ['Scholar', 'Monash High Achiever Scholarship, 2023 to 2026'], ['Gold', 'Medalist · International Digital Innovation & Invention Challenge 2021'], ['RM1.5M', 'Property deals closed in one month · ranked 3rd at my agency, as a part-timer against full-time agents'], ['10+', 'Web3 sponsors & strategic partners secured as Founding Head of PR']];
// "Who's behind this" story: Copilot's draft adopted by Pascal (2026-12-06), cleaned only for voice bans (no negation contrast). Facts per pascal-story.
const ABOUT_STORY = [
  ['p', "In my foundation year, I ran on one formula: study hard, work hard and score well. I put in more than 12 hours a day of study and work, Sundays included, and finished 1st in my business stream."],
  ['p', "The formula had worked everywhere I pointed it, so I kept pointing it at everything. That same year, I won the chess tournament hosted at Monash University Foundation Year. While studying full-time, I also worked part-time as a real estate agent, closed RM1.5 million in property deals in a single month and ranked 3rd at my agency against full-time agents."],
  ['p', "From the outside, it looked like I was killing it. But deep down, I knew something was missing."],
  ['p', "What was missing was direction. I had a formula for execution, but I did not yet have a framework for deciding where that execution should be pointed. I knew how to work hard, but I had never consciously decided what all that work was meant to build."],
  ['p', "So I priced my own degree."],
  ['p', "Without scholarships, 3 years at Monash would cost more than RM120,000, with every tutorial hour costing about RM208. I realised that this price bought several things at once. It bundled together 4 Hidden Assets:"],
  ['list', ['Credential', 'Knowledge', 'Status', 'Infrastructure']],
  ['p', "I was extracting only one of them, Knowledge, and using it mainly to produce grades."],
  ['p', "Identifying the 4 Hidden Assets was only the beginning. Assets create value when they are intentionally deployed toward a destination, and owning them changes nothing until you do."],
  ['p', "That raised the question I had overlooked:"],
  ['q', "What am I trying to build with my degree?"],
  ['p', "If you already know the career or field you want to enter, that future becomes your destination. You can then reverse engineer the capabilities, judgment, relationships and systems required to reach it, and build a Career Moat that protects your position once you get there."],
  ['p', "If you do not yet have one precise destination, you still need a clear direction. Your Career Moat becomes the unifying objective: building a combination of advantages that is difficult for AI or another graduate to reproduce as a whole, even while the exact role, industry or opportunity keeps changing."],
  ['p', "For me, one major direction was getting close to the people building Web3 and blockchain. Once that endpoint became clear, every decision became easier. Instead of asking which module, club or title looked most impressive, I started asking:"],
  ['q', "Which choice moves me closer to that destination while strengthening my Career Moat?"],
  ['p', "With the goal defined, I reverse engineered the path back from it. The fastest route to the people building the industry was through a role that dealt directly with outside organisations. The Monash Blockchain Club did not have one, so I proposed the role and became its founding Head of Public Relations."],
  ['p', "At the same time, I spent a year on the Monash Blockchain Club's research team, where I studied blockchain technology, Web3 and the wider digital-asset world. I also took Introduction to Financial Technology, the university elective where I first learned many of these ideas formally."],
  ['p', "Together, the research team and the elective built my Knowledge. The Head of Public Relations title gave me Status, and a legitimate reason to approach founders and C-suite executives. The Monash name and the Blockchain Club behind me provided Credential. The club, the university and free student access to blockchain events provided Infrastructure."],
  ['p', "Each asset did a different job, and all 4 were deployed toward the same destination."],
  ['p', "The PR team I led went on to secure more than 10 Web3 sponsors and strategic partners, including World, IOTA, Pudgy Penguins, KDX and the Blockchain for Good Alliance."],
  ['p', "The result I am proudest of came after the title and the partnerships: helping our members gain real industry exposure and pathways to internships."],
  ['p', "That experience became one application of the system I now call Degree Arbitrage: intentionally extracting and deploying all 4 Hidden Assets in your degree toward the future you want to build."],
  ['p', "Your destination determines what you need to build. Degree Arbitrage deploys the 4 Hidden Assets in your degree toward it. The result is a Career Moat that is difficult for AI or another graduate to reproduce as a whole."],
  ['p', "Your Career Moat is the distinctive combination of what you can do, how you think and judge, who knows and trusts you, and what you have built. One achievement, qualification or technical skill is too small to carry it alone."],
  ['p', "My Web3 pathway strengthened one part of that larger moat. Direct relationships with founders and C-suite executives built Relational Equity. A complete Career Moat also needs Asymmetric Capability, Calibrated Judgment and Scalable Architecture."],
  ['p', "That changed how I understood university. A degree is one of the largest investments many students will make, in money, time and opportunity. Most students still treat it as a qualification to complete, or a default path to follow because it comes next."],
  ['p', "So it should be intentionally architected around the life and career each student is trying to build."],
  ['p', "When your destination is clear, reverse engineer the path from it. When it is still unclear, choose a direction, run deliberate experiments and build a Career Moat that keeps your options open while making you harder to replace or replicate."],
  ['p', "My path is the case I built and tested the first version of this method on. Another student does not need to copy it. Every student begins with different goals, strengths, constraints and opportunities, and the purpose of Degree Arbitrage is to architect those ingredients into a path of their own."],
  ['end', "Today, I help students do exactly that: extract all 4 Hidden Assets from their degrees, deploy them toward an intentional destination and build a Career Moat around what makes them uniquely valuable."],
];
const ABOUT_STORY_HOME = [0, 3, 4, 5, 6, 7, 13, 14, 17, 19, 21, 29].map((i) => ABOUT_STORY[i]);
const ProofGrid = ({ onMore }) => {
  const [narrow, setNarrow] = React.useState(() => window.matchMedia('(max-width: 639px)').matches);
  React.useEffect(() => { const m = window.matchMedia('(max-width: 639px)'), f = () => setNarrow(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return (
    <>
      <div className="pl-proof-eb" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 18, whiteSpace: 'nowrap' }}>INTERNATIONAL MEDALIST · #1 IN ACADEMICS · MONASH SCHOLAR</div>
      <div style={{ display: 'grid', gridTemplateColumns: narrow ? 'repeat(2, minmax(0, 1fr))' : 'repeat(3, minmax(0, 1fr))', gap: '28px 32px' }}>
        {PROOF.map(([n, l]) => (
          <div key={l}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 30, letterSpacing: '-0.03em', color: 'var(--fg)' }}><CountUp value={n} /></div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>
      {onMore && <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '22px 0 0', maxWidth: '60ch' }}>I am also a certified coach, with the Goodwill Career Coach and Navigator Professional Certificate and the Microsoft Leadership Coaching and Mentoring using AI Professional Certificate. My full record is on the About page.</p>}
      {onMore && <a href={window.plPage('about')} onClick={(e) => { e.preventDefault(); onMore(); setTimeout(() => { const el = document.getElementById('record'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); }, 400); }} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, marginTop: 14, color: 'var(--accent)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>See my track record</a>}
    </>
  );
};
const About = ({ onMore, hideEyebrow }) => (
  <section style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
    <div className="pl-about" style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 56, alignItems: 'center' }}>
      <Reveal className="pl-about-pic">
        <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', overflow: 'hidden', aspectRatio: '4 / 5', background: 'var(--bg-card)' }}>
          <img src="assets/pascal-portrait.jpg" alt="Pascal Leong" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '60% 30%' }} />
          <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, var(--slate-950-a55))' }}></div>
        </div>
      </Reveal>
      <Reveal delay={120} className="pl-about-txt">
        {hideEyebrow ? null : <Eyebrow>Who's behind this</Eyebrow>}
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 3.6vw, 42px)', letterSpacing: '-0.035em', lineHeight: 1.06, margin: hideEyebrow ? '0 0 22px' : '20px 0 22px', color: 'var(--fg)' }}>
          I ranked 1st in my stream, and it bought me almost nothing.
        </h2>
        {(onMore ? ABOUT_STORY_HOME : ABOUT_STORY).map(([k, t], i) => k === 'list'
          ? <ul key={i} style={{ margin: '0 0 18px', paddingLeft: 22, color: 'var(--fg)', fontSize: 16.5, lineHeight: 1.7 }}>{t.map((x) => <li key={x}>{x}</li>)}</ul>
          : <p key={i} style={{ fontSize: 16.5, lineHeight: 1.65, color: k === 'q' || k === 'end' ? 'var(--fg)' : 'var(--fg-muted)', fontWeight: k === 'q' || k === 'end' ? 600 : 400, margin: k === 'end' ? '0 0 30px' : '0 0 18px', maxWidth: '52ch' }}>{t}</p>)}
        {onMore && <a href={window.plPage('about')} onClick={(e) => { e.preventDefault(); onMore(); }} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, marginBottom: 22, color: 'var(--accent)', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>More about me <iconify-icon icon="ph:arrow-right-bold" width="14"></iconify-icon></a>}
        <ProofGrid onMore={onMore} />
      </Reveal>
    </div>
  </section>
);

/* ---- Live Capital Burn Rate calculator ---- */
const BurnRateCalc = ({ onGetNavigator }) => {
  const [hours, setHours] = React.useState(45);
  const [busywork, setBusywork] = React.useState(0);
  const reclaimWk = Math.round(hours * (busywork / 100));
  const Slider = ({ label, value, setValue, min, max, unit }) => (
    <div style={{ marginBottom: 26 }}>
      <div className="pl-calc-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-muted)', flex: '1 1 180px', minWidth: 0 }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--fg)', flexShrink: 0 }}>{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => { if (window.__plCalcPV !== window.PL_PV) { window.__plCalcPV = window.PL_PV; window.plTrack('calculator_use', { location: window.plLoc ? window.plLoc(e.currentTarget) : '' }); } setValue(Number(e.target.value)); }}
        style={{ width: '100%', minHeight: 44, accentColor: 'var(--accent)', cursor: 'pointer' }} />
    </div>
  );
  return (
    <div data-calc="" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: 'clamp(28px, 3vw, 40px)', display: 'grid', gridTemplateColumns: '1fr 0.9fr', gap: 40, alignItems: 'center' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 18 }}>The Busywork Calculator</div>
        <Slider label="Hours on uni work / week" value={hours} setValue={setHours} min={10} max={80} unit="h" />
        <Slider label={<>How much of your uni work feels like busywork?<br />(your estimate, 0 to 100%)</>} value={busywork} setValue={setBusywork} min={0} max={100} unit="%" />
        <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '4px 0 0', maxWidth: '40ch' }}>
          Drag the sliders to see how much of your week goes to low-liquidity busywork.
        </p>
      </div>
      <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', border: '1px solid var(--accent)', padding: '34px 28px', textAlign: 'center', background: 'var(--accent-soft)', boxShadow: 'var(--glow-mint-soft)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--accent)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>You could reclaim</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(48px, 6vw, 72px)', letterSpacing: '-0.045em', lineHeight: 1, color: 'var(--accent)', margin: '12px 0 2px' }} className="text-glow">{reclaimWk}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>hours / week</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)', letterSpacing: '0.04em', marginTop: 18, lineHeight: 1.5 }}>This uses your own estimate, not a study.</div>
        {onGetNavigator && <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--fg-muted)' }}>{reclaimWk > 0 ? `You could reclaim ${reclaimWk} hours a week. Know where they should go instead.` : 'Know where those hours should go instead.'}</div>
          <PLButton onClick={onGetNavigator} style={{ padding: '12px 20px', fontSize: 13.5 }}>Get The Unit Navigator</PLButton>
        </div>}
      </div>
    </div>
  );
};

/* ---- Tools / interactive apps: one live, spaces for the rest ---- */
const MoatTools = ({ onCTA, onTool, onAllTools }) => {
  const tools = [
    { id: 'clock', icon: 'clock-countdown', title: 'AI Displacement Clock', body: 'Map any target role against the AI-2027 timeline and watch automation pressure arrive.' },
    { id: 'scorecard', icon: 'gauge', title: 'Career Moat Scorecard', body: 'A 7-question, industry-calibrated diagnostic that grades how defensible your skill stack is.' },
    { id: 'degree', icon: 'calculator', title: 'Degree ROI Calculator', body: 'Run your tuition through the Capital Burn Rate framework against the displacement timeline.', soon: true },
  ];
  return (
    <section style={{ padding: '120px 32px 0', maxWidth: 1200, margin: '0 auto' }}>
      <Reveal><Eyebrow>Interactive tools</Eyebrow></Reveal>
      <Reveal delay={60}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 3.6vw, 42px)', letterSpacing: '-0.035em', margin: '20px 0 14px', color: 'var(--fg)', maxWidth: 760, lineHeight: 1.05 }}>
          Stop guessing. Run the numbers on your moat.
        </h2>
        <p style={{ fontSize: 16.5, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '0 0 44px', maxWidth: '56ch' }}>
          Small calculators and diagnostics that turn the frameworks into something you can actually feel. Start with the live one below.
        </p>
      </Reveal>
      <Reveal delay={120}><BurnRateCalc /></Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 16 }}>
        {tools.map((t, i) => {
          const Card = () => {
            const [hover, setHover] = React.useState(false);
            return (
              <button onClick={() => onTool && onTool(t.id)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
                style={{ textAlign: 'left', cursor: 'pointer', width: '100%', height: '100%', boxSizing: 'border-box',
                  background: 'var(--bg-card)', border: `1px solid ${hover ? 'var(--accent)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-lg)', padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 12,
                  boxShadow: hover ? '0 0 0 1px var(--accent), var(--glow-mint-soft)' : 'none',
                  transform: hover ? 'translateY(-3px)' : 'none', transition: 'all var(--dur-base) var(--ease-snap)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ width: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--accent-soft)', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-md)' }}>
                    <iconify-icon icon={`ph:${t.icon}-thin`} width="22" style={{ color: 'var(--accent)' }}></iconify-icon>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: t.soon ? 'var(--fg-muted)' : 'var(--accent)', border: '1px solid var(--border)', borderRadius: 'var(--radius-pill)', padding: '4px 9px' }}>
                    {t.soon
                      ? <><span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--fg-subtle)' }}></span>Soon</>
                      : <><span className="pulse-ring" style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--accent)' }}></span>Live</>}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em', color: 'var(--fg)', margin: '4px 0 0' }}>{t.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--fg-muted)', margin: 0, flex: 1 }}>{t.body}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: 'var(--accent)', marginTop: 4 }}>
                  {t.soon ? 'Preview' : 'Open tool'}
                  <iconify-icon icon="ph:arrow-right-bold" width="14" style={{ transform: hover ? 'translateX(3px)' : 'none', transition: 'transform var(--dur-base) var(--ease-snap)' }}></iconify-icon>
                </span>
              </button>
            );
          };
          return <Reveal key={t.id} delay={i * 70}><Card /></Reveal>;
        })}
      </div>
      <Reveal delay={160}>
        <div style={{ marginTop: 28, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', letterSpacing: '0.06em', textAlign: 'center' }}>
          Two live now, one in the lab. <a onClick={onAllTools} style={{ color: 'var(--accent)', cursor: 'pointer' }}>Browse the tools →</a>
        </div>
      </Reveal>
    </section>
  );
};

/* ---- FAQ ---- */
const FaqLink = ({ to, children }) => {
  const ext = /^https?:/.test(to);
  const st = { color: 'var(--accent)', cursor: 'pointer', textDecoration: 'none', display: 'inline-block', padding: '12px 0', margin: '-12px 0', minHeight: 44, boxSizing: 'border-box', verticalAlign: 'baseline' };
  const hv = (e, v) => { e.currentTarget.style.textDecoration = v; };
  const label = typeof children === 'string' ? children : '';
  return <a href={ext ? to : window.plPage(to)} {...(ext ? { target: '_blank', rel: 'noopener' } : {})} className="faq-link" style={st} onMouseEnter={(e) => hv(e, 'underline')} onMouseLeave={(e) => hv(e, 'none')}
    onClick={(e) => { window.plTrack('cta_click', { location: 'home-faq', label }); if (!ext) { e.preventDefault(); window.PL_NAV && window.PL_NAV(to); } }}>{children}</a>;
};
const FAQItem = ({ q, a, open, onToggle }) => (
  <div style={{ borderBottom: '1px solid var(--border)' }}>
    <button className="pl-faq-btn" onClick={(e) => { if (!open) window.plTrack('faq_open', { q: typeof q === 'string' ? q : '', location: window.plLoc ? window.plLoc(e.currentTarget) : '' }); onToggle(); }} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, textAlign: 'left' }}>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, letterSpacing: '-0.01em', color: 'var(--fg)' }}>{q}</span>
      <iconify-icon icon="ph:plus-bold" width="18" style={{ color: 'var(--accent)', flexShrink: 0, transform: open ? 'rotate(45deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-snap)' }}></iconify-icon>
    </button>
    <div style={{ maxHeight: open ? 4000 : 0, overflow: 'hidden', transition: 'max-height var(--dur-slow) var(--ease-out)' }}>
      <div style={{ margin: '0 0 24px', maxWidth: '64ch' }}>{(Array.isArray(a) ? a : [a]).map((x, i, arr) => <p key={i} style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--fg-muted)', margin: i === arr.length - 1 ? 0 : '0 0 12px' }}>{x}</p>)}</div>
    </div>
  </div>
);

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  const items = [
    { q: "Is everything here really free?", a: [
      <>Yes, and it stays free. The same system I run is free in 4 places: The Unit Navigator, my Tuesday newsletter on Substack, my socials (e.g., YouTube, Instagram), and the <FaqLink to="library">Library</FaqLink> (top menu, under Free), with my Dictionary, prompts and every past issue. I built The Unit Navigator over 3 years at Monash because nobody handed me one.</>,
      <>If a 1-on-1 or a live cohort isn't possible for you right now, you are not locked out. Money should never be the reason you graduate without a plan. You need time, agency and determination.</>,
      <>When you want more than the free system, there are 2 ways to work with me. <FaqLink to="sprint">The 28-Day Career Moat Sprint</FaqLink> is the live cohort: 4 weeks building your Career Moat with me and other students on the same path. <FaqLink to="table">The Architect's Table</FaqLink> is the 1-on-1 built together: I run the audits, build the plan and set up the systems with you, personalized to your degree, and you carry them out.</>,
    ] },
    { q: "Will your system, free or 1-on-1, work at my university, in my country?", a: [
      "Yes. Most universities give students access to some version of the same 4 assets, The 4 Hidden Assets: Credential, Knowledge, Status and Infrastructure. Their strength and duration vary by institution, and the fees, the units and the job market change by country.",
      "That is why the method travels. The Unit Navigator walks you through pricing your own syllabus in your own currency (₹, RM, US$ or any other), and checking it against live job ads in your own city. The inputs are yours, so the decision fits your university.",
      "I built it at Monash in Malaysia. The method uses your own fees, units and local job market, so it is designed to travel. Cross-market student results will show where it needs to adapt. Wherever you study, the real question is whether you're running Degree Arbitrage: extracting all 4 Hidden Assets from your degree and building them into a Career Moat the market will pay for. That market is employers, clients, or your own customers.",
    ] },
    { q: "Do I need to be technical or good with AI?", a: [
      "No. If you've used ChatGPT or any AI chatbot at a basic level, you're ready. The Unit Navigator includes prompts and step-by-step templates.",
      <>In <FaqLink to="table">The Architect's Table</FaqLink>, my 8-week 1-on-1, we meet on Zoom for Session 1, a progress call in week 4 and Session 2. Every week you send me a short update (about 5 minutes) or book a 20-minute call, and I reply to any message within 24 hours. Short recorded lessons teach each step, so our calls go to your own case. I set up my full toolkit around your degree, and you keep it: the Degree Arbitrage and Career Moat audits with scorecards, my AI workflows, a second brain, and the Mental Models I use to make decisions. You learn each one by using it on your own units, with me checking your work.</>,
    ] },
    { q: "I already have high grades (GPA, CGPA or %). Why would I need this?", a: [
      "Keep the grades. Then ask yourself 3 questions. Is there a straight line from your grades to the job you want: the pay, the work you'd actually do, the company and the city? If there is, how much of the hiring decision do grades decide, in this era and in your country? In the US, only 42% of employers plan to screen graduates by GPA in 2026, down from 73% in 2019 (NACE Job Outlook 2026). And what decides the rest?",
      "Beyond grades, employers may consider your major, experience, demonstrated skills and the evidence you can show. The weight differs by role and market. What you build there is what I call your Career Moat.",
      "A Career Moat is the combination of capabilities, judgment and trust that makes you harder to replace or copy.",
      "In plain words: can you do the rare thing, do you point it at the right thing, do people trust you to do it, and does it work when you're not in the room? A transcript alone does not demonstrate all four.",
    ] },
  ];
  return (
    <section style={{ padding: '120px 32px 0', maxWidth: 820, margin: '0 auto' }}>
      <Reveal><Eyebrow>FAQ</Eyebrow></Reveal>
      <Reveal delay={60}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 3.6vw, 42px)', letterSpacing: '-0.035em', margin: '20px 0 36px', color: 'var(--fg)', lineHeight: 1.05 }}>
          Questions students ask before they start.
        </h2>
      </Reveal>
      <Reveal delay={120}>
        <div>
          {items.map((it, i) => (
            <FAQItem key={i} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </Reveal>
    </section>
  );
};

Object.assign(window, { About, MoatTools, FAQ, FAQItem, BurnRateCalc });
