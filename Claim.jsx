
// Navigator route: free Unit Navigator, email opt-in.

const NavigatorClaim = () => {
  const [copied, setCopied] = React.useState(false);
  const [wide, setWide] = React.useState(typeof window !== 'undefined' && window.innerWidth >= 768);
  React.useEffect(() => {
    const f = () => setWide(window.innerWidth >= 768);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const features = [
    ['Phase 1 · The Reality Check', 'So you can see your 2 Burn Rates (what 1 hour of your degree costs you, in your own currency: ₹, RM, US$ or any other) and your Hurdle Rate, the minimum return an hour must clear.'],
    ['Phase 2 · The Ikigai Engine', 'So you can set your Required Skill Stack: the 3 hard skills this year has to install, checked against where the market is still paying.'],
    ['Phase 3 · Execution', 'So you can get Ground Truth on any unit before you enroll, using 4 tactics: seniors, your future lecturer, live job ads and AI.'],
    ['The Best CO-STAR AI Prompt for unit selection', 'So you can get a take, audit or skip call on every unit, with the syllabus lines as evidence.'],
  ];
  const steps = [['01', 'Enter your email'], ['02', 'Open the link and duplicate it into your free Notion account'], ['03', 'Run Phase 1 tonight.']];
  return (
    <>
      {/* Hero follows the newsletter page pattern (Pascal, 2026-12-05): centered, eyebrow → headline → description → bonus → CTA → italic P.S. The opt-in sits above the fold; details follow. */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '72px 24px 0', textAlign: 'center' }}>
        <Reveal delay={60}><div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 22 }}>The Unit Navigator · Free</div></Reveal>
        <Reveal delay={120}><h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(34px, 5.4vw, 56px)', letterSpacing: '-0.04em', lineHeight: 1.08, margin: '0 0 30px', color: 'var(--fg)', textWrap: 'balance' }}>See which units are worth your hours, and which ones are only costing you.</h1></Reveal>
        <Reveal delay={180}><p style={{ fontSize: 19, lineHeight: 1.7, color: 'var(--fg-muted)', margin: '0 auto 26px', maxWidth: '52ch' }}>The 3-Phase Syllabus Audit in one free Notion page. Price every class hour, and get a take, audit or skip call on every unit, with evidence, before you enroll.</p></Reveal>
        <Reveal delay={210}><p style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--fg)', margin: '0 0 34px' }}>Free forever. Updates included. Unsubscribe in one click.</p></Reveal>
        <Reveal delay={240}><div style={{ display: 'flex', justifyContent: 'center' }}><NavigatorOptin id="navigator-form" micro="1 email. Free forever. You also get my Tuesday issue, and you can unsubscribe in one click." /></div></Reveal>
        <Reveal delay={300}><div style={{ marginTop: 26, fontStyle: 'italic', fontSize: 14.5, lineHeight: 1.7, color: 'var(--fg-muted)' }}>P.S. Phase 1 takes about 20 minutes tonight, and it changes how you see every unit you have left.</div></Reveal>
      </section>
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '72px 32px 0' }}>
        <Reveal>
          <div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--fg-muted)', marginBottom: 16 }}>WHAT'S INSIDE</div>
              <div style={{ display: 'grid', gridTemplateColumns: wide ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)', gap: wide ? '24px 48px' : 16, marginBottom: 36 }}>
                {features.map(([n, d]) => (
                  <div key={n} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <iconify-icon icon="ph:check-bold" width="17" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }}></iconify-icon>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg)', lineHeight: 1.4 }}>{n}</div>
                      <div style={{ fontSize: 15, color: 'var(--fg-muted)', lineHeight: 1.5, marginTop: 2 }}>{d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--fg-muted)', margin: '0 0 36px', maxWidth: '80ch' }}>Your email gets your Notion link first. Then every Tuesday you get one short issue: 3 things happening in education and AI, 2 Mental Models to think with, and 1 thing to do that week. <a href="#/kit" onClick={(e) => { e.preventDefault(); window.PL_NAV && window.PL_NAV('kit'); }} style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>See The Tuesday Issue</a>.</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: wide ? 'repeat(3, minmax(0, 1fr))' : 'minmax(0, 1fr)', gap: 20, marginTop: 56, paddingTop: 28, borderTop: '1px solid var(--border)' }}>
            {steps.map(([n, t]) => (
              <div key={n} style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', letterSpacing: '0.1em' }}>{n}</span>
                <span style={{ fontSize: 15, color: 'var(--fg)', lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.04em', color: 'var(--fg-muted)', marginTop: 20 }}>A 20-minute read. Phase 4 is in progress, and your link gets every update.</div>
        </Reveal>
      </section>
      <HomeObjections />
      <WhereYourWeekGoes />
    </>
  );
};

Object.assign(window, { NavigatorClaim });
