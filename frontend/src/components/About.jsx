import { useEffect, useRef } from 'react'

const mono = "'Space Mono',monospace"

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.style.opacity = '0'
    el.style.transform = 'translateY(18px)'
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setTimeout(() => {
        el.style.transition = 'opacity .55s ease, transform .55s ease'
        el.style.opacity = '1'
        el.style.transform = 'none'
      }, delay)
    }, { threshold: 0.12 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref}>{children}</div>
}

const B = ({ children }) => <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{children}</strong>

const STATS = [['8.5', 'CGPA'], ['10+', 'Months Experience'], ['7+', 'Projects Built'], ['2', 'Bachelor Degrees']]
const FACTS = [
  ['Degree', 'B.E. Computer Engineering', 'GEC Gandhinagar · CGPA 8.5'],
  ['Arts', 'B.A. Bharatnatyam', 'Double degree — Engineering + Classical Dance'],
  ['Working', 'Levrez Technologies', 'Junior Software Engineer · Sep 2026 – Present'],
]

export default function About({ onOpenBeyondTech }) {
  return (
    <section id="about" style={{ background: 'var(--bg-primary)', padding: 'clamp(3rem,8vw,5rem) clamp(1rem,5vw,2rem)' }}>
      <div className="container">
        <span className="section-tag">// 01 — About</span>
        <h2 className="section-title">About Me</h2>
        <div className="ab-grid">
          <FadeIn>
            <p className="ab-p">
              I'm a <B>Junior Software Engineer</B> at <B>Levrez Technologies</B>, working on Python
              backends, browser automation and AI engineering. What excites me most about technology
              is its ability to solve everyday problems — whether that's reducing food waste, building
              smarter AI assistants, or creating experiences people genuinely enjoy.
            </p>
            <p className="ab-p">
              Beyond engineering, I hold a <B>Bachelor's degree in Bharatnatyam</B> — making me a
              double-degree holder across Computer Engineering and Classical Arts. I've been dancing
              for over <B>15 years</B>, completed my Arangetram at age 13, and was ranked at{' '}
              <B>state level in 2018</B>. I also have four years of classical vocal training. I believe
              this discipline and creativity directly shapes how I approach engineering.
            </p>
            <p className="ab-p">I love connecting with curious, passionate people and building things that matter.</p>
            <div className="ab-stats">
              {STATS.map(([n, l]) => (
                <div key={l}><span className="ab-num">{n}</span><span className="ab-lbl">{l}</span></div>
              ))}
            </div>
            <button className="ab-btn" onClick={onOpenBeyondTech}>🎭 Beyond Tech →</button>
          </FadeIn>
          <FadeIn delay={120}>
            <div className="ab-panel">
              <div className="ab-head">Quick Facts</div>
              {FACTS.map(([label, value, sub]) => (
                <div key={label} className="ab-row">
                  <div className="ab-lbl" style={{ minWidth: 62 }}>{label}</div>
                  <div><span className="ab-val">{value}</span><span className="ab-sub">{sub}</span></div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
      <style>{`
        .ab-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:2.5rem;align-items:start}
        .ab-p{font-size:.97rem;color:var(--text-secondary);line-height:1.85;margin-bottom:1.2rem}
        .ab-stats{display:flex;flex-wrap:wrap;gap:1.75rem;margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border)}
        .ab-num{display:block;font:700 1.55rem/1 ${mono};color:var(--accent)}
        .ab-lbl{display:block;font:.6rem ${mono};color:var(--text-secondary);text-transform:uppercase;letter-spacing:.08em}
        .ab-btn{margin-top:2rem;padding:.65rem 1.25rem;border:2px solid var(--accent);background:transparent;color:var(--accent);font:700 .75rem ${mono};text-transform:uppercase;cursor:pointer;transition:all .2s}
        .ab-btn:hover,.ab-btn:focus-visible{background:var(--accent);color:#000;box-shadow:var(--shadow-lg);transform:translate(-2px,-2px)}
        .ab-panel{background:var(--bg-secondary);border:1.5px solid var(--border2);border-left:3px solid var(--accent)}
        .ab-head{padding:.85rem 1.1rem;background:var(--bg-tertiary);border-bottom:1px solid var(--border);font:700 .65rem ${mono};color:var(--accent);text-transform:uppercase;letter-spacing:.12em}
        .ab-row{display:flex;gap:1rem;padding:.85rem 1.1rem;border-bottom:1px solid var(--border)}
        .ab-val{display:block;font:700 .8rem ${mono};color:var(--text-primary)}
        .ab-sub{display:block;font-size:.73rem;color:var(--text-secondary);line-height:1.5}
      `}</style>
    </section>
  )
}
