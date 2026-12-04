// MechanismSection: the Degree Arbitrage building, The 4 Hidden Assets and the 4 pillars, and the Career Moat (3 + 1).

// Degree Arbitrage building, redrawn from figure da-building in artifacts/degree-arbitrage-models-v7. Edit labels here only.
const DA_BUILDING = {
  multiplier: { t: 'Scalable Architecture', tag: 'Multiplier', s: 'makes the moat pay you when you are not in the room' },
  roof: {
    t: 'Career Moat',
    items: [
      { t: 'Asymmetric Capability', from: 'built mainly by Academic + Resource' },
      { t: 'Calibrated Judgment', from: 'built by reps (practice)' },
      { t: 'Relational Equity', from: 'built mainly by Identity + Brand' },
    ],
  },
  beam: { t: 'Proof of Work System', s: 'turns what you extract into proof others can check' },
  pillars: [
    { t: 'Academic', asset: 'Knowledge' },
    { t: 'Resource', asset: 'Infrastructure' },
    { t: 'Identity', asset: 'Status' },
    { t: 'Brand', asset: 'Credential' },
  ],
  assetsLabel: 'The 4 Hidden Assets you already paid for',
  hurdles: [
    { t: 'Class-hour Hurdle Rate', s: 'higher bar' },
    { t: 'Any-hour Hurdle Rate', s: 'lower bar' },
  ],
  ground: {
    label: 'The ground: what your fees cost you per hour',
    items: [
      { t: 'Capital Burn Rate', s: 'price of 1 class hour' },
      { t: 'Active Semester Burn Rate', s: 'price of 1 hour of your 40-hour week' },
    ],
  },
  toolbox: { label: 'Toolbox, at university and after', items: ['Productivity', 'AI orchestration', 'Second Brain', 'Mindset', 'Mental models'] },
  // Count of shape-tagged figures in degree-arbitrage-models-v7/index.html, checked 2026-11-29.
  modelCount: 98,
};

const dabMono = { fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase' };

const DABuilding = () => {
  const b = DA_BUILDING;
  return (
    <figure aria-label="The Degree Arbitrage Blueprint" style={{ margin: '44px 0 0' }}>
      <style>{'.dab-pillars{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.dab-roof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.dab-ground{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media (max-width:560px){.dab-pillars{grid-template-columns:repeat(2,minmax(0,1fr))}.dab-roof{gap:6px}.dab-frame{padding:14px 10px 12px!important}.dab-cell{padding:10px 6px!important}.dab-rt{font-size:12.5px!important}.dab-rf{font-size:11px!important}.dab-pillars .dab-cell{min-height:100px!important}}'}</style>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ border: '1px dashed var(--accent)', borderRadius: 999, padding: '8px 18px', textAlign: 'center', background: 'var(--accent-soft)' }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--fg)' }}><span style={{ color: 'var(--accent)' }}>× </span>{b.multiplier.t}</span>
              <span style={{ ...dabMono, color: 'var(--accent)', marginLeft: 8 }}>{b.multiplier.tag}</span>
              <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 2 }}>{b.multiplier.s}</div>
            </div>
          </div>
        </Reveal>
        <div className="dab-frame" style={{ marginTop: 14, border: '1px dashed var(--border-strong)', borderRadius: 'var(--radius-lg)', padding: '22px 20px 16px' }}>
          <Reveal delay={60}>
            <div aria-hidden="true" style={{ height: 'clamp(28px, 6vw, 52px)', margin: '0 4%', background: 'linear-gradient(180deg, var(--accent), var(--accent-press))', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }}></div>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-md)', padding: '14px 12px', boxShadow: 'var(--glow-mint-soft)' }}>
              <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.02em', color: 'var(--accent)', marginBottom: 12 }}>{b.roof.t}</div>
              <div className="dab-roof">
                {b.roof.items.map((r) => (
                  <div key={r.t} className="dab-cell" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm, 8px)', padding: '12px 12px', textAlign: 'center' }}>
                    <div className="dab-rt" style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3, color: 'var(--fg)' }}>{r.t}</div>
                    <div className="dab-rf" style={{ fontSize: 12, lineHeight: 1.4, color: 'var(--fg-muted)', marginTop: 4 }}>{r.from}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div style={{ marginTop: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-md)', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--fg)' }}>{b.beam.t}</div>
              <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--fg-muted)', marginTop: 2 }}>{b.beam.s}</div>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="dab-pillars" style={{ marginTop: 10 }}>
              {b.pillars.map((p) => (
                <div key={p.t} className="dab-cell" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px 10px 12px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 132 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em', color: 'var(--fg)' }}>{p.t}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--fg-muted)' }}>Arbitrage</div>
                  </div>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, marginTop: 12, ...dabMono, letterSpacing: '0.06em', fontSize: 10.5, color: 'var(--accent)', overflowWrap: 'anywhere' }}>{p.asset}</div>
                </div>
              ))}
            </div>
            <div style={{ ...dabMono, color: 'var(--fg-muted)', textAlign: 'center', marginTop: 10 }}>{b.assetsLabel}</div>
          </Reveal>
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px dashed var(--border-strong)', textAlign: 'center' }}>
            <div style={{ ...dabMono, color: 'var(--fg-subtle)' }}>{b.toolbox.label}</div>
            <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--fg-muted)', marginTop: 4 }}>{b.toolbox.items.join(' · ')}</div>
          </div>
        </div>
        <Reveal delay={240}>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {b.hurdles.map((h, i) => (
              <div key={h.t}>
                <div style={{ fontSize: 12.5, color: i === 0 ? 'var(--accent)' : 'var(--fg-muted)', marginBottom: 4 }}><span style={{ fontWeight: 700 }}>{h.t}</span> · {h.s}</div>
                <div aria-hidden="true" style={{ borderTop: `2px dashed ${i === 0 ? 'var(--accent)' : 'var(--fg-subtle)'}` }}></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '12px' }}>
            <div className="dab-ground">
              {b.ground.items.map((g) => (
                <div key={g.t} style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3, color: 'var(--fg)' }}>{g.t}</div>
                  <div style={{ fontSize: 12, lineHeight: 1.4, color: 'var(--fg-muted)', marginTop: 2 }}>{g.s}</div>
                </div>
              ))}
            </div>
            <div style={{ ...dabMono, color: 'var(--fg-subtle)', textAlign: 'center', marginTop: 10 }}>{b.ground.label}</div>
          </div>
        </Reveal>
      </div>
      <figcaption style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--fg-muted)', margin: '26px auto 0', maxWidth: '62ch', textWrap: 'pretty' }}>
        This is The Degree Arbitrage Blueprint. Read it from the ground up. Your fees set the price of every hour. Those fees already bought The 4 Hidden Assets. Each pillar pulls one out, the Proof of Work System turns it into proof others can check, and the Career Moat sits on top. Behind these floors sit {b.modelCount} drawn models. Picking the few your degree needs, in the right order, is the work I do with you.
      </figcaption>
    </figure>
  );
};

const MECH_ASSETS = [
  { asset: 'Credential', pillar: 'Brand Arbitrage', icon: 'seal-check', d: "Borrowing the trust of your university's name, or anything that carries it (a club, a title, an event), so people take you seriously before you have your own proof." },
  { asset: 'Knowledge', pillar: 'Academic Arbitrage', icon: 'books', d: 'Optimizing your academic choices (the units you pick, who you work with, how you learn, and when and where you put in the hours) to maximize the hard skills and proof of work the market pays for, not the grades the rubric rewards.' },
  { asset: 'Status', pillar: 'Identity Arbitrage', icon: 'door-open', d: 'Using who you are at university (a student, or a leadership role) as a legitimate reason to reach decision-makers and experts who would ignore you otherwise. Use it while the reason lasts, because it shrinks at graduation and ends when the fresh-grad window closes.' },
  { asset: 'Infrastructure', pillar: 'Resource Arbitrage', icon: 'buildings', d: 'Using the 5 kinds of resources your university gives you access to (Places, Tools & info, Money, People, Programmes) for your own goals, at little or no extra cost.' },
];

// Wording matches the Career Moat entry in Glossary.jsx and the Notion Dictionary.
const MOAT_TERMS = [
  { t: 'Asymmetric Capability', d: 'the polymathic synthesis of unrelated disciplines and ruthless critical thinking, applied to a high-value market gap.', q: 'can you do the rare thing' },
  { t: 'Calibrated Judgment', d: 'the ability to choose the right problem and the right move under uncertainty, before the market confirms the answer.', q: 'do you point it at the right thing' },
  { t: 'Relational Equity', d: 'your deep human network, your personal brand, and the unquantifiable trust you hold with decision-makers.', q: 'do people trust you to do it' },
  { t: 'Scalable Architecture', mult: true, d: "the systems that decouple a moat's payout from your hourly presence.", q: "does it work when you're not in the room" },
];

const MechanismSection = ({ hideEyebrow }) => (
  <section style={{ padding: '120px 32px 0', maxWidth: 1100, margin: '0 auto' }}>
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

Object.assign(window, { MechanismSection, DA_BUILDING });
