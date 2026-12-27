import { useEffect, useRef } from 'react'
import HeroImg from '../assest/p.jpeg'

const mono = "'Space Mono',monospace"
const MARQUEE = ['Python', 'FastAPI', 'Playwright', 'CDP', 'LangChain', 'LangGraph', 'Agentic RAG', 'MCP', 'PostgreSQL', 'Qdrant', 'Docker', 'AWS', 'Bharatnatyam']
const ROLES = ['Software Engineer', 'AI Explorer', 'Creative Builder', 'Classical Artist']
const BADGES = ['AI', 'ML', 'Python', 'FastAPI', 'Playwright', 'RAG', 'LangChain', 'MCP', 'Bharatnatyam']
const STICKERS = [
  ['CREATE', { top: '8%', right: '-16%' }], ['BUILD', { top: '30%', right: '-20%' }],
  ['AI', { bottom: '34%', right: '-11%' }], ['LEARN', { bottom: '10%', right: '-17%' }],
  ['DANCE', { top: '60%', left: '-11%' }],
]

export default function Home() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.style.opacity = '0'u
    el.style.transform = 'translateY(24px)'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity .7s ease, transform .7s ease'
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
  }, [])

  return (
    <>
      <section id="home" className="hm">
        <div className="container">
          <div className="hm-grid" ref={ref}>
            <div>
              <div className="hm-status"><span className="hm-dot" />Junior Software Engineer @ Levrez</div>
              <h1 className="hm-name">RAJVI<br /><span style={{ color: 'var(--accent)' }}>B.</span></h1>
              <div className="hm-row">{ROLES.map(r => <span key={r} className="hm-chip">{r}</span>)}</div>
              <p className="hm-tag">Building AI products, solving real-world problems, and collecting stories along the way.</p>
              <div className="hm-row hm-cta">
                <a href="#about" className="btn btn-primary">About Me</a>
                <a href="#projects" className="btn btn-outline">View Projects</a>
              </div>
              <div className="hm-row">{BADGES.map(b => <span key={b} className="badge">{b}</span>)}</div>
            </div>
            <div className="hm-right">
              <div style={{ position: 'relative' }}>
                <div className="hm-frame"><img src={HeroImg} alt="Rajvi B." /></div>
                {STICKERS.map(([t, pos], i) => (
                  <div key={t} className="hm-sticker" style={{ ...pos, animationDelay: `${i * 0.3}s` }}>{t}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hm-mq">
        <div className="hm-track">
          {[...MARQUEE, ...MARQUEE].map((item, i) => <span key={i}>{item} ✦</span>)}
        </div>
      </div>

      <style>{`
        .hm{min-height:100vh;display:flex;align-items:center;padding:90px 0 2rem;background:var(--bg-primary);overflow:hidden}
        .hm-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;width:100%}
        .hm-status{display:inline-flex;align-items:center;gap:.5rem;background:var(--bg-tertiary);border:1.5px solid var(--accent);padding:.28rem .8rem;font:.72rem ${mono};color:var(--accent);margin-bottom:1.4rem}
        .hm-dot{width:7px;height:7px;flex-shrink:0;border-radius:50%;background:#4ade80;animation:pulse 2s infinite}
        .hm-name{font-size:clamp(3rem,8vw,5.5rem);line-height:.93;letter-spacing:-.04em;color:var(--text-primary);margin-bottom:.8rem}
        .hm-row{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.4rem}
        .hm-cta{gap:1rem;margin-bottom:2rem}
        .hm-chip{font:.72rem ${mono};color:var(--text-secondary);border:1px solid var(--border2);padding:.18rem .55rem}
        .hm-tag{font-size:clamp(.95rem,2.2vw,1.1rem);color:var(--text-secondary);line-height:1.75;margin-bottom:1.75rem;max-width:460px}
        .hm-right{display:flex;justify-content:center}
        .hm-frame{width:min(320px,75vw);aspect-ratio:4/5;border:3px solid var(--accent);box-shadow:8px 8px 0 var(--accent);overflow:hidden;animation:float 6s ease-in-out infinite}
        .hm-frame img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
        .hm-sticker{position:absolute;font:700 .6rem ${mono};background:var(--accent);color:var(--bg-primary);padding:.18rem .45rem;animation:stFloat 4s ease-in-out infinite}
        .hm-mq{background:var(--accent);border-block:2px solid var(--text-primary);overflow:hidden;padding:.65rem 0}
        .hm-track{display:flex;width:max-content;white-space:nowrap;animation:marquee 24s linear infinite}
        .hm-track span{padding:0 1.5rem;font:700 .72rem ${mono};color:var(--bg-primary);text-transform:uppercase}
        @keyframes float{0%,100%{transform:rotate(2deg)}50%{transform:rotate(2deg) translateY(-11px)}}
        @keyframes marquee{to{transform:translateX(-50%)}}
        @keyframes pulse{50%{opacity:.35}}
        @keyframes stFloat{50%{transform:translateY(-6px)}}
        @media(max-width:768px){
          .hm-grid{grid-template-columns:1fr;gap:2.5rem;text-align:center}
          .hm-row{justify-content:center}
          .hm-sticker{display:none}
        }
      `}</style>
    </>
  )
}
