// Home landing parts: Navigator opt-in form, objection rows, Work With Me card, closing panel.
const homeMono = { fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase' };

// Shown after every email sign-up: why to open the welcome email, and how to move it to Primary.
// Only promise what the Substack welcome email holds: the Unit Navigator link and the Tuesday issue.
const INBOX_STEPS = [
  'Open my welcome email. If you cannot see it, check Promotions and Spam.',
  'Gmail app: tap ⋮, then Move to, then Primary. On a computer, drag it onto the Primary tab. In Spam, tap Not spam.',
  'Reply with one word. A reply tells your inbox you want my emails.',
];
const InboxSteps = ({ lead }) => (
  <div style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px 18px', background: 'var(--bg-card)', textAlign: 'left' }}>
    <div style={{ ...homeMono, fontSize: 10.5, color: 'var(--accent)', marginBottom: 8 }}>1 more step · 10 seconds</div>
    <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--fg)', margin: '0 0 12px' }}>{lead}</p>
    <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {INBOX_STEPS.map((t, i) => (
        <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 14, lineHeight: 1.5, color: 'var(--fg-muted)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)', flexShrink: 0 }}>0{i + 1}</span><span>{t}</span>
        </li>
      ))}
    </ol>
  </div>
);

const NavigatorOptin = ({ id, micro }) => {
  const [done, setDone] = React.useState(false);
  const [email, setEmail] = React.useState('');
  if (done) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, maxWidth: 520 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--accent-soft)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-md)', padding: '16px 20px' }}>
        <iconify-icon icon="ph:check-circle-bold" width="22" style={{ color: 'var(--accent)', flexShrink: 0 }}></iconify-icon>
        <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg)', lineHeight: 1.45 }}>You're in. Your Unit Navigator is ready. Open it now.</span>
      </div>
      <PLButton href={window.PL_LINKS.navigatorDuplicate}>Open The Unit Navigator</PLButton>
      <InboxSteps lead="I also emailed you a copy of the link to keep. Tuesday's issue comes from the same address, so if that email sits in Promotions or Spam, the next issues land there too." />
    </div>
  );
  return (
    <div style={{ maxWidth: 520 }}>
      <form id={id} action={window.PL_LINKS.subscribeAction} method="post" onSubmit={(e) => { e.preventDefault(); if (!email) return; window.plSubscribe(email); window.plTrack && window.plTrack('navigator_optin_submit', { location: window.plLoc ? window.plLoc(e.currentTarget) : '' }); setDone(true); }} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your best email" aria-label="Your best email"
          style={{ flex: '1 1 220px', minWidth: 0, minHeight: 48, boxSizing: 'border-box', background: 'var(--bg-input)', color: 'var(--fg)', border: '1px solid var(--fg-subtle)', borderRadius: 'var(--radius-md)', padding: '14px 16px', fontSize: 15, fontFamily: 'var(--font-body)' }} />
        <PLButton type="submit">Get The Unit Navigator Free</PLButton>
      </form>
      <div style={{ marginTop: 12, fontSize: 13.5, lineHeight: 1.5, color: 'var(--fg-muted)' }}>{micro}</div>
    </div>
  );
};

const HOME_OBJECTIONS = [
  { icon: 'gift', q: 'Is it really free?', a: 'Yes. Your email gets The Unit Navigator and one issue a week.' },
  { icon: 'graduation-cap', q: 'Will it fit my degree?', a: 'It runs on your own units, fees and hours, for any degree.' },
  { icon: 'notion-logo', q: 'Do I need to know Notion?', a: 'No. You duplicate it into your own free Notion account in one click.' },
];

const HomeObjections = () => (
  <section className="pl-obj-sec" style={{ padding: '56px 32px 0', maxWidth: 1200, margin: '0 auto' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
      {HOME_OBJECTIONS.map((o, i) => (
        <Reveal key={o.q} delay={i * 70}>
          <div className="pl-obj" style={{ height: '100%', boxSizing: 'border-box', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <iconify-icon icon={'ph:' + o.icon + '-bold'} width="22" style={{ color: 'var(--accent)' }}></iconify-icon>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--fg)' }}>{o.q}</div>
            <div style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--fg-muted)' }}>{o.a}</div>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

const WWM_FACTS = [['8', 'weeks'], ['5', 'pieces of work'], ['ph:seal-check-bold', 'each checked by me']];
const WWM_CSS = '.pl-wwm{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr);gap:clamp(24px,4vw,48px);align-items:stretch}'
  + '.pl-wwm-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}'
  + '@keyframes pl-live-glow{0%,100%{text-shadow:0 0 18px rgba(45,212,191,0.45),0 0 48px rgba(45,212,191,0.22)}50%{text-shadow:0 0 30px rgba(45,212,191,0.9),0 0 90px rgba(45,212,191,0.45)}}'
  + '@keyframes pl-live-dot{0%,100%{opacity:1}50%{opacity:0.25}}'
  + '.pl-live-glow{animation:pl-live-glow 2.4s ease-in-out infinite}.pl-live-dot{animation:pl-live-dot 1.2s ease-in-out infinite}'
  + '@media (max-width:767px){.pl-wwm{grid-template-columns:minmax(0,1fr)}}'
  + '@media (prefers-reduced-motion:reduce){.pl-live-glow,.pl-live-dot{animation:none}}';

const WorkWithMe = ({ onNav }) => (
  <section style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
    <style>{WWM_CSS}</style>
    <SectionHead eyebrow="1-on-1 with Pascal" title="Want your Career Moat built with you, 1-on-1?" />
    <Reveal delay={100}>
      <div className="chosen-glow" style={{ marginTop: 36, position: 'relative', overflow: 'hidden', background: 'var(--bg-card)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-xl)', padding: 'clamp(20px, 4vw, 44px)' }}>
        <div aria-hidden className="dot-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }}></div>
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 80% 30%, var(--mint-500-a10), transparent 55%)' }}></div>
        <div className="pl-wwm" style={{ position: 'relative' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
            <div style={{ ...homeMono, color: 'var(--accent)' }}>By application only</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(34px, 4.6vw, 54px)', letterSpacing: '-0.045em', lineHeight: 1.0, color: 'var(--fg)', margin: 0 }}>The Architect's Table</h3>
            <p style={{ fontSize: 'clamp(17px, 1.6vw, 19px)', lineHeight: 1.55, color: 'var(--fg-muted)', margin: 0, maxWidth: '44ch' }}>8 weeks, 1-on-1. <span style={{ color: 'var(--fg)', fontWeight: 600 }}>5 pieces of work built on your own degree</span>, each one checked by me. Built to give you clarity and certainty on 4 things, from your degree's 4 Hidden Assets to the companies you want to work for.</p>
            <div className="pl-wwm-facts" style={{ marginTop: 4 }}>
              {WWM_FACTS.map(([n, l]) => (
                <div key={l} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
                  {n.startsWith('ph:')
                    ? <iconify-icon icon={n} width="34" height="34" style={{ color: 'var(--accent)', display: 'block' }}></iconify-icon>
                    : <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 34, letterSpacing: '-0.04em', lineHeight: 1, color: 'var(--fg)' }}>{n}</span>}
                  <span style={{ fontSize: 13, lineHeight: 1.35, color: 'var(--fg-muted)' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-lg)', padding: 'clamp(20px, 3vw, 32px)', display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span aria-hidden className="pl-live-dot" style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)', flexShrink: 0 }}></span>
              <span style={{ ...homeMono, color: 'var(--accent)' }}>Founding round · open now</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'nowrap' }}>
              <span className="pl-live-glow pl-wwm-80" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(80px, 8.4vw, 120px)', letterSpacing: '-0.06em', lineHeight: 0.9, color: 'var(--accent)' }}>80%</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 3.4vw, 40px)', letterSpacing: '-0.03em', lineHeight: 1, color: 'var(--fg)' }}>off</span>
            </div>
            <div style={{ fontSize: 15.5, lineHeight: 1.5, color: 'var(--fg-muted)' }}>the full rate, in the founding round</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
              <iconify-icon icon="ph:armchair-bold" width="20" style={{ color: 'var(--accent)', flexShrink: 0 }}></iconify-icon>
              <span style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--fg)' }}>Only 3 seats per round</span>
            </div>
            <PLButton onClick={() => onNav('table')} style={{ width: '100%', marginTop: 4 }}>Apply For 1-on-1 With Pascal</PLButton>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

const HomeClosing = () => (
  <section style={{ padding: '130px 32px 0', maxWidth: 900, margin: '0 auto' }}>
    <Reveal>
      <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: 'clamp(40px, 6vw, 64px) clamp(24px, 5vw, 48px)', textAlign: 'center', background: 'radial-gradient(circle at 50% 0%, var(--mint-500-a10), transparent 60%)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-0.045em', lineHeight: 1.02, margin: '0 0 32px', color: 'var(--fg)' }}>Don't just get a degree.<br /><span style={{ color: 'var(--accent)' }}>Architect a moat.</span></h2>
        <div style={{ display: 'flex', justifyContent: 'center', textAlign: 'left' }}><NavigatorOptin id="closing-form" micro="1 email. Free forever. You also get my Tuesday issue, and you can unsubscribe in one click." /></div>
      </div>
    </Reveal>
  </section>
);

Object.assign(window, { InboxSteps, NavigatorOptin, HomeObjections, WorkWithMe, HomeClosing });
