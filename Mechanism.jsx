// MechanismSection: the Degree Arbitrage building, The 4 Hidden Assets and the 4 pillars, and the Career Moat (3 + 1).

// The Degree Arbitrage Blueprint: the SVG of figure da-building, copied byte for byte from artifacts/degree-arbitrage-models-v8/index.html (Pascal, 2026-12-04: copy the exact model, edit nothing).
// To update, re-copy the <svg> from the models page. Only the colour variables and class rules in DAB_CSS come from that page's dark theme.
const DA_BLUEPRINT_SVG = `<svg viewBox="0 0 640 500" role="img" aria-label="Building: burn rates as ground, two hurdle lines, four hidden assets each feeding one arbitrage, Proof of Work beam, Career Moat roof, tools frame." xmlns="http://www.w3.org/2000/svg"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker><marker id="arA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/></marker></defs><rect x="30" y="12" width="580" height="290" rx="8" style="fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 4"/><polygon points="60,150 320,20 580,150" class="cell hi"/><text x="320.0" y="58.0" class="mut" text-anchor="middle" font-size="11">× Scalable Architecture</text><text x="320.0" y="78.0" class="acc" text-anchor="middle" font-size="16" font-weight="700">Career Moat</text><rect x="108.0" y="98.0" width="124.0" height="44.0" rx="5" class="cell"/><text x="170.0" y="116.0" class="lab" text-anchor="middle" font-size="11" font-weight="600">Asymmetric</text><text x="170.0" y="131.0" class="lab" text-anchor="middle" font-size="11" font-weight="600">Capability</text><rect x="258.0" y="98.0" width="124.0" height="44.0" rx="5" class="cell"/><text x="320.0" y="116.0" class="lab" text-anchor="middle" font-size="11" font-weight="600">Calibrated</text><text x="320.0" y="131.0" class="lab" text-anchor="middle" font-size="11" font-weight="600">Judgment</text><rect x="408.0" y="98.0" width="124.0" height="44.0" rx="5" class="cell"/><text x="470.0" y="116.0" class="lab" text-anchor="middle" font-size="11" font-weight="600">Relational</text><text x="470.0" y="131.0" class="lab" text-anchor="middle" font-size="11" font-weight="600">Equity</text><rect x="70.0" y="176.0" width="500.0" height="34.0" rx="5" class="cell hi"/><text x="320.0" y="192.0" class="acc" text-anchor="middle" font-size="12" font-weight="700">Proof of Work System</text><text x="320.0" y="205.0" class="mut" text-anchor="middle" font-size="10">turns what you extract into proof others can check</text><rect x="75.0" y="236.0" width="108.0" height="56.0" rx="5" class="cell"/><text x="129.0" y="260.0" class="lab" text-anchor="middle" font-size="12" font-weight="700">Academic</text><text x="129.0" y="276.0" class="lab" text-anchor="middle" font-size="12">Arbitrage</text><line x1="129.0" y1="352.0" x2="129.0" y2="296.0" style="stroke:var(--muted);stroke-width:1.4" marker-end="url(#ar)"/><rect x="75.0" y="354.0" width="108.0" height="34.0" rx="5" class="cell"/><text x="129.0" y="376.0" class="lab" text-anchor="middle" font-size="12" font-weight="600">Knowledge</text><line x1="129.0" y1="234.0" x2="129.0" y2="212.0" style="stroke:var(--accent);stroke-width:1.8" marker-end="url(#arA)"/><rect x="205.0" y="236.0" width="108.0" height="56.0" rx="5" class="cell"/><text x="259.0" y="260.0" class="lab" text-anchor="middle" font-size="12" font-weight="700">Resource</text><text x="259.0" y="276.0" class="lab" text-anchor="middle" font-size="12">Arbitrage</text><line x1="259.0" y1="352.0" x2="259.0" y2="296.0" style="stroke:var(--muted);stroke-width:1.4" marker-end="url(#ar)"/><rect x="205.0" y="354.0" width="108.0" height="34.0" rx="5" class="cell"/><text x="259.0" y="376.0" class="lab" text-anchor="middle" font-size="12" font-weight="600">Infrastructure</text><line x1="259.0" y1="234.0" x2="259.0" y2="212.0" style="stroke:var(--accent);stroke-width:1.8" marker-end="url(#arA)"/><rect x="335.0" y="236.0" width="108.0" height="56.0" rx="5" class="cell"/><text x="389.0" y="260.0" class="lab" text-anchor="middle" font-size="12" font-weight="700">Identity</text><text x="389.0" y="276.0" class="lab" text-anchor="middle" font-size="12">Arbitrage</text><line x1="389.0" y1="352.0" x2="389.0" y2="296.0" style="stroke:var(--muted);stroke-width:1.4" marker-end="url(#ar)"/><rect x="335.0" y="354.0" width="108.0" height="34.0" rx="5" class="cell"/><text x="389.0" y="376.0" class="lab" text-anchor="middle" font-size="12" font-weight="600">Status</text><line x1="389.0" y1="234.0" x2="389.0" y2="212.0" style="stroke:var(--accent);stroke-width:1.8" marker-end="url(#arA)"/><rect x="465.0" y="236.0" width="108.0" height="56.0" rx="5" class="cell"/><text x="519.0" y="260.0" class="lab" text-anchor="middle" font-size="12" font-weight="700">Brand</text><text x="519.0" y="276.0" class="lab" text-anchor="middle" font-size="12">Arbitrage</text><line x1="519.0" y1="352.0" x2="519.0" y2="296.0" style="stroke:var(--muted);stroke-width:1.4" marker-end="url(#ar)"/><rect x="465.0" y="354.0" width="108.0" height="34.0" rx="5" class="cell"/><text x="519.0" y="376.0" class="lab" text-anchor="middle" font-size="12" font-weight="600">Credential</text><line x1="519.0" y1="234.0" x2="519.0" y2="212.0" style="stroke:var(--accent);stroke-width:1.8" marker-end="url(#arA)"/><line x1="190.0" y1="176.0" x2="175.0" y2="146.0" style="stroke:var(--accent);stroke-width:1.8" marker-end="url(#arA)"/><line x1="450.0" y1="176.0" x2="465.0" y2="146.0" style="stroke:var(--accent);stroke-width:1.8" marker-end="url(#arA)"/><text x="110.0" y="170.0" class="mut" text-anchor="middle" font-size="9">Academic + Resource</text><text x="530.0" y="170.0" class="mut" text-anchor="middle" font-size="9">Identity + Brand</text><line x1="320.0" y1="176.0" x2="320.0" y2="146.0" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3" marker-end="url(#ar)"/><text x="338.0" y="168.0" class="mut" text-anchor="start" font-size="9">reps</text><text x="320.0" y="345.0" class="mut" text-anchor="middle" font-size="10">The 4 Hidden Assets you already paid for</text><line x1="70.0" y1="406.0" x2="312.0" y2="406.0" class="ser hi" stroke-dasharray="6 4"/><line x1="328.0" y1="418.0" x2="570.0" y2="418.0" class="ser hi" stroke-dasharray="6 4"/><text x="191.0" y="400.0" class="acc" text-anchor="middle" font-size="10" font-weight="600">Class-hour Hurdle Rate (higher bar)</text><text x="449.0" y="412.0" class="acc" text-anchor="middle" font-size="10" font-weight="600">Any-hour Hurdle Rate (lower bar)</text><rect x="70.0" y="424.0" width="242.0" height="40.0" rx="5" class="cell"/><text x="191.0" y="441.0" class="lab" text-anchor="middle" font-size="12" font-weight="600">Capital Burn Rate</text><text x="191.0" y="456.0" class="mut" text-anchor="middle" font-size="10">price of 1 class hour</text><rect x="328.0" y="424.0" width="242.0" height="40.0" rx="5" class="cell"/><text x="449.0" y="441.0" class="lab" text-anchor="middle" font-size="12" font-weight="600">Active Semester Burn Rate</text><text x="449.0" y="456.0" class="mut" text-anchor="middle" font-size="10">price of 1 hour of your 40-hour week</text><line x1="40.0" y1="472.0" x2="600.0" y2="472.0" class="ax"/><text x="320.0" y="490.0" class="mut" text-anchor="middle" font-size="10">The ground: what your fees cost you per hour</text><text x="320.0" y="312.0" class="mut" text-anchor="middle" font-size="9">Dashed frame = The Undergraduate OS: tools you use now (uni) and later (career)</text><text x="320.0" y="324.0" class="mut" text-anchor="middle" font-size="9">Productivity · AI orchestration · Second Brain · Mindset · Mental Models</text></svg>`;
// Models behind the Blueprint, 2026-12-04: 115 in model-register.csv, 100 of them drawn in degree-arbitrage-models-v8. Copy says "More than 100".
const DAB_CSS = '.dab-svg{--bg:#020817;--card:#0F1A30;--fg:#F1F5F9;--muted:#8A9BB5;--border:#1B2942;--strong:#2C3E5C;--accent:#2DD4BF;--soft:rgba(45,212,191,.10);--alert:#F59E0B;--alert-soft:rgba(245,158,11,.12);--danger:#EF4444;--danger-soft:rgba(239,68,68,.12);background:var(--card);border:1px solid var(--border);border-radius:10px;padding:18px;font-family:Inter,system-ui,sans-serif}'
  + '.dab-svg svg{width:100%;height:auto;color:var(--fg);display:block}.dab-svg .lab{fill:var(--fg)}.dab-svg .mut{fill:var(--muted)}.dab-svg .acc{fill:var(--accent)}.dab-svg .alert{fill:var(--alert)}'
  + '.dab-svg .cell{fill:var(--bg);stroke:var(--strong);stroke-width:1.2}.dab-svg .cell.hi{fill:var(--soft);stroke:var(--accent);stroke-width:2}.dab-svg .cell.warn{fill:var(--alert-soft);stroke:var(--alert);stroke-width:2}.dab-svg .cell.danger{fill:var(--danger-soft);stroke:var(--danger);stroke-width:2}'
  + '.dab-svg .ser{stroke:var(--muted);stroke-width:2.2;fill:none}.dab-svg .ser.hi{stroke:var(--accent);stroke-width:3}.dab-svg .ax{stroke:var(--muted);stroke-width:1.4}'
  + '.dab-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}.dab-hint{display:none}'
  + '@media (max-width:639px){.dab-svg{padding:10px}.dab-scroll svg{min-width:600px}.dab-hint{display:block}'
  + '.dab-scroll{mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 34px),transparent 100%);-webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 34px),transparent 100%)}}';

// Caption, bottom to top, in the same order as the figure. Grade 5 wording (Pascal, 2026-12-04).
const DAB_STEPS = [
  'The ground. Your fees put a price on every hour of your degree. The two lines above it are the bar each hour has to clear.',
  'The 4 pillars of Degree Arbitrage: Academic, Resource, Identity and Brand Arbitrage. Your fees already paid for The 4 Hidden Assets, and each pillar pulls one of them out of your degree. Academic pulls out Knowledge. Resource pulls out Infrastructure. Identity pulls out Status. Brand pulls out Credential.',
  'The Proof of Work System. It turns what you pull out into proof that other people can check, like a project, a page or a result.',
  'The roof is your Career Moat: the edge only you hold. It has 3 parts: rare skills (Asymmetric Capability), good judgment (Calibrated Judgment) and people who trust you (Relational Equity). Scalable Architecture, at the very top, makes that edge keep paying you when you are not in the room.',
  'The dashed frame is The Undergraduate OS, your toolbox for the whole building: Productivity, AI orchestration, Second Brain, Mindset and Mental Models.',
];

// Drawn 640 wide. On phones it keeps a readable size and scrolls sideways inside its own box.
const DABlueprint = ({ label }) => (
  <div>
    <style>{DAB_CSS}</style>
    <div className="dab-svg">
      <div className="dab-scroll" role="img" aria-label={label || 'The Degree Arbitrage Blueprint'} dangerouslySetInnerHTML={{ __html: DA_BLUEPRINT_SVG }} />
    </div>
    <div className="dab-hint" style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginTop: 8 }}>Swipe sideways to see all of it</div>
  </div>
);

const DABuilding = () => (
  <figure aria-label="The Degree Arbitrage Blueprint" style={{ margin: '44px 0 0' }}>
    <div style={{ maxWidth: 860, margin: '0 auto' }}><Reveal><DABlueprint /></Reveal></div>
    <figcaption style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--fg-muted)', margin: '26px auto 0', maxWidth: '62ch', textWrap: 'pretty' }}>
      <span style={{ color: 'var(--fg)', fontWeight: 600 }}>This is The Degree Arbitrage Blueprint. Read it from the bottom up.</span>
      <ol style={{ margin: '12px 0 0', paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {DAB_STEPS.map((t) => <li key={t}>{t}</li>)}
      </ol>
      <span style={{ display: 'block', marginTop: 14, color: 'var(--fg)' }}>More than 100 models sit behind this Blueprint, and I keep adding more. In a 1-on-1, I pick the ones your degree needs, set the order you use them in, and we use them on your degree together.</span>
    </figcaption>
  </figure>
);

const MECH_ASSETS = [
  { asset: 'Credential', pillar: 'Brand Arbitrage', icon: 'seal-check', d: "Borrowing the trust of your university's name, or anything that carries it (a club, a title, an event), so people take you seriously before you have your own proof.", w: "Stays after graduation, and fades slowly as the names on your CV get older." },
  { asset: 'Knowledge', pillar: 'Academic Arbitrage', icon: 'books', d: 'Optimizing 5 academic choices so your studies give you the hard skills and proof of work the market pays for, with your grades kept at the level you need:', list: ["How you learn.", "The units you pick, and what each one is for.", "How many hours each task gets.", "When and where you put in those hours.", "Who you work with."], w: "Ends on graduation day, when lectures, tutors and marking stop. What you learned stays with you." },
  { asset: 'Status', pillar: 'Identity Arbitrage', icon: 'door-open', d: 'Using who you are at university (a student, or a leadership role) as a legitimate reason to reach decision-makers and experts who would ignore you otherwise.', w: "Drops on graduation day, when you stop being a student. It ends when you stop counting as a fresh grad, about 1 to 3 years later." },
  { asset: 'Infrastructure', pillar: 'Resource Arbitrage', icon: 'buildings', d: 'Using the 5 kinds of resources your university gives you access to (Places, Tools & info, Money, People, Programmes) for your own goals, at little or no extra cost.', w: "Ends when your student account closes, often weeks after graduation. Then only a few alumni perks stay. Check your own university's date." },
];

// Wording matches the Career Moat entry in Glossary.jsx and the Notion Dictionary.
const MOAT_TERMS = [
  { t: 'Asymmetric Capability', d: 'the ability to produce a valuable outcome that few others can match, built through exceptional depth, an unusual combination of skills, or both.', q: 'can you do the rare thing' },
  { t: 'Calibrated Judgment', d: 'the ability to choose the right problem and the right move under uncertainty, before the market confirms the answer.', q: 'do you point it at the right thing' },
  { t: 'Relational Equity', d: 'your deep human network, your personal brand, and the unquantifiable trust you hold with decision-makers.', q: 'do people trust you to do it' },
  { t: 'Scalable Architecture', mult: true, d: "the systems that decouple a moat's payout from your hourly presence.", q: "does it work when you're not in the room" },
];

const MechanismSection = ({ hideEyebrow }) => (
  <section id="blueprint" style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
    <SectionHead eyebrow={hideEyebrow ? '' : 'The System'} title="Your degree bundles 4 assets at one price.">
      <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--fg-muted)', margin: '22px 0 0', maxWidth: '62ch', textWrap: 'pretty' }}>
        <span style={{ color: 'var(--fg)', fontWeight: 600 }}>The 4 Hidden Assets:</span> the 4 separable assets bundled into every degree at a single price: Credential, Knowledge, Status, and Infrastructure. Each is extracted by exactly one pillar of Degree Arbitrage.
      </p>
    </SectionHead>
    <DABuilding />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16, marginTop: 44 }}>
      {MECH_ASSETS.map((a, i) => (
        <Reveal key={a.asset} delay={i * 70}>
          <div className="pl-card-c" style={{ height: '100%', boxSizing: 'border-box', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '28px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em', color: 'var(--fg)', margin: 0 }}>{a.asset}</h3>
              <iconify-icon icon={`ph:${a.icon}-thin`} width="28" style={{ color: 'var(--accent)' }}></iconify-icon>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-muted)' }}>
              Extracted by <span style={{ color: 'var(--accent)' }}>{a.pillar}</span>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--fg-muted)', margin: 0 }}>{a.d}</p>
            {a.list && <ol style={{ margin: 0, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 15, lineHeight: 1.5, color: 'var(--fg)' }}>{a.list.map((t) => <li key={t}>{t}</li>)}</ol>}
            {a.w && <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--fg-muted)', margin: 'auto 0 0', paddingTop: 12, borderTop: '1px solid var(--border)' }}><span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginRight: 8 }}>Window</span>{a.w}</p>}
          </div>
        </Reveal>
      ))}
    </div>
    <Reveal delay={120}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, lineHeight: 1.5, letterSpacing: '-0.01em', color: 'var(--fg)', margin: '36px 0 0', maxWidth: '62ch', textWrap: 'pretty' }}>
        The result is a <span style={{ color: 'var(--accent)' }}>Career Moat</span>: your un-replicable advantage, built from Asymmetric Capability, Calibrated Judgment and Relational Equity. A 4th element, Scalable Architecture, multiplies a moat that already exists.
      </p>
    </Reveal>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 12, marginTop: 24 }}>
      {MOAT_TERMS.map((m) => (
        <div key={m.t} style={{ background: 'var(--bg-card)', border: m.mult ? '1px dashed var(--accent)' : '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {m.mult && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>× Multiplier</div>}
          <div style={{ fontWeight: 700, fontSize: 15.5, color: 'var(--fg)' }}>{m.t}</div>
          <div style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--fg-muted)' }}>{m.d.charAt(0).toUpperCase() + m.d.slice(1)}</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.45, color: 'var(--accent)', marginTop: 'auto', paddingTop: 4 }}>In plain words: {m.q}?</div>
        </div>
      ))}
    </div>
  </section>
);

Object.assign(window, { MechanismSection, DABlueprint, DABuilding });
