// SprintPage: The 28-Day Career Moat Sprint waitlist.

const SPRINT_WEEKS = [
  'Your Capital Burn Rate and Hurdle Rate, built live. You leave with your own numbers.',
  'The 4 pillars of Degree Arbitrage, run live on two volunteer degrees. You leave with your scored Degree Arbitrage and Career Moat audit, and the 1 or 2 career paths best supported by your current evidence, constraints and opportunities.',
  'Scope a proof-of-work project with AI as the execution layer. You ship at least 1 in public, on a page you own. Stack 2 or 3 if you have the time, and I give feedback on each one.',
  'Your Semester Map for next semester and your 90-Day Map, with your Career Moat one-pager on the front. You leave knowing your next moves.',
];
const SPRINT_PROMISES = [
  "Extracting Maximum Value from your degree's 4 Hidden Assets",
  'Architecting every semester left with intention',
  'Identifying the career paths you can realistically win in',
  'Positioning yourself for the companies you want to work for',
];

const SPRINT_FAQ = [
  { q: 'When does it start?', a: 'I have not set the start date yet. I confirm the date and the seats first, and I email the waitlist before anyone else.' },
  { q: 'How much does it cost?', a: 'Each country has its own price, set for that market. The waitlist hears the price for your country first, before deciding whether to join.' },
  { q: 'Do I need to be good with AI?', a: 'No. Week 3 shows you how to use AI as the execution layer for your own project.' },
];

const SprintPage = () => {
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);
  const toForm = () => { const el = document.getElementById('sprint-form'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' }); };
  return (
    <>
      {/* Hero follows the newsletter page pattern (Pascal, 2026-12-05): centered, eyebrow → headline → description → bonus → form → italic P.S. The waitlist form sits above the fold. */}
      <section className="dot-bg" style={{ padding: '72px 24px 0' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <Reveal delay={60}><div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 22 }}>The 28-Day Career Moat Sprint · Live cohort</div></Reveal>
          <Reveal delay={120}><h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(34px, 5.4vw, 56px)', letterSpacing: '-0.04em', lineHeight: 1.08, margin: '0 0 30px', color: 'var(--fg)', textWrap: 'balance' }}>The 28 days every student should spend before paying for another semester.</h1></Reveal>
          <Reveal delay={180}><p style={{ fontSize: 19, lineHeight: 1.7, color: 'var(--fg-muted)', margin: '0 auto 26px', maxWidth: '52ch' }}>A live cohort to decide what your next semester must build, then leave with 5 pieces of work.</p></Reveal>
          <Reveal delay={195}><p style={{ fontSize: 19, lineHeight: 1.7, fontWeight: 600, color: 'var(--fg)', margin: '0 auto 26px', maxWidth: '52ch' }}>28 days. 5 pieces of work.</p></Reveal>
          <Reveal delay={210}><p style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--fg)', margin: '0 0 34px' }}>The waitlist hears the price and the start date first. Free to join.</p></Reveal>
          <Reveal delay={240}>
            <div id="sprint-form" style={{ maxWidth: 560, margin: '0 auto', textAlign: 'left' }}>
              {done ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="chosen-glow" style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--accent-soft)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-md)', padding: '16px 20px' }}>
                    <iconify-icon icon="ph:check-circle-bold" width="22" style={{ color: 'var(--accent)' }}></iconify-icon>
                    <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg)' }}>You're on the waitlist.</span>
                  </div>
                  <InboxSteps lead="When seats open, I tell you by email, from the same address as my welcome email and Tuesday's issue. If that email sits in Promotions or Spam, the seat news lands there too." />
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); if (email) { window.plSubscribe(email); window.plTrack && window.plTrack('sprint_waitlist_submit', { location: window.plLoc ? window.plLoc(e.currentTarget) : '' }); setDone(true); } }}>
                  <div className="pl-subform" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <input id="sprint-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your best email" aria-label="Your best email"
                      style={{ flex: '1 1 220px', minWidth: 0, minHeight: 48, boxSizing: 'border-box', background: 'var(--bg-input)', color: 'var(--fg)', border: '1px solid var(--fg-subtle)', borderRadius: 'var(--radius-md)', padding: '14px 16px', fontSize: 15, fontFamily: 'var(--font-body)' }} />
                    <PLButton type="submit">Join The Sprint Waitlist</PLButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
          <Reveal delay={300}><div style={{ marginTop: 26, fontStyle: 'italic', fontSize: 14.5, lineHeight: 1.7, color: 'var(--fg-muted)' }}>P.S. I have not set the start date yet. I confirm the date and the seats first, and the waitlist hears before anyone else.</div></Reveal>
        </div>
        <div style={{ maxWidth: 760, margin: '40px auto 0', textAlign: 'center' }}>
          <Reveal delay={200}>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--fg-muted)', margin: '0 auto', maxWidth: '52ch' }}>In 28 days you leave with 5 pieces of work. You build the same 5 types of work as the 1-on-1, at group depth with live feedback: your Capital Burn Rate and Hurdle Rate, a scored Degree Arbitrage audit, a scored Career Moat audit, at least 1 shipped proof-of-work project on a page you own, and your Semester Map and 90-Day Map.</p>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--fg-muted)', margin: '16px auto 0', maxWidth: '52ch' }}>Built for Year 2 to 5 and final-semester students who want to build with others on the same path. Final-semester students can still build the audit, direction and proof, but have less time to use university-only assets before access ends. If you want your own case worked 1-on-1, see <a href={window.plPage('table')} onClick={(e) => { e.preventDefault(); window.PL_NAV && window.PL_NAV('table'); }} style={{ color: 'var(--accent)', fontWeight: 600 }}>The Architect's Table</a>.</p>
          </Reveal>
        </div>
        <div className="pl-m2" data-mobile-layout="" style={{ maxWidth: 1200, margin: '56px auto 0', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16 }}>
          {SPRINT_WEEKS.map((w, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="pl-card-c" style={{ height: '100%', boxSizing: 'border-box', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>Week {i + 1}</div>
                <p style={{ fontSize: 15, lineHeight: 1.58, color: 'var(--fg)', margin: 0 }}>{w}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section style={{ padding: '120px 32px 0', maxWidth: 1000, margin: '0 auto' }}>
        <SectionHead eyebrow="THE 4 PROMISES" title="Built to give you clarity and certainty on:" />
        <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column' }}>
          {SPRINT_PROMISES.map((p, i) => (
            <Reveal key={p} delay={i * 60}>
              <div style={{ display: 'flex', gap: 20, alignItems: 'baseline', padding: '22px 0', borderTop: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent)', flexShrink: 0 }}>{i + 1}</span>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.015em', color: 'var(--fg)', lineHeight: 1.25 }}>{p}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '20px 0 0', maxWidth: '62ch' }}>In the cohort you work on these 4 with other students, and I give live feedback in every session.</p>
      </section>
      <FAQBlock items={SPRINT_FAQ} />
      <CTAPanel><PLButton onClick={toForm}>Join The Sprint Waitlist</PLButton></CTAPanel>
    </>
  );
};

Object.assign(window, { SprintPage });
