import { useEffect, useRef } from 'react'

const mono = "'Space Mono',monospace"
const GH = 'https://github.com/rajvib21/'
const P = (type, name, desc, stack, repo, live) => ({ type, name, desc, stack: stack.split(','), github: repo && GH + repo, live })

const PROJECTS = [
  P('AI · Productivity', 'AI Habit Tracker & Productivity Coach', 'Productivity dashboard with progress heatmaps, mood tracking, completion trends, and AI-generated weekly performance summaries.', 'Python,React.js,LangChain,PostgreSQL', 'AI-HABIT_COACH'),
  P('AI · NLP', 'AI RAG Chatbot', 'RAG chatbot using OpenAI Embeddings and LangChain with text chunking, vector search, and semantic retrieval for context-aware Q&A over product documentation.', 'Python,LangChain,OpenAI,FastAPI,SQLite', null, 'https://netai.netaihub.tech/'),
  P('Tool · Network', 'MIB Browser', 'MIB Browser with search engine supporting 100,000+ OIDs. Includes List, Table, and Tree views plus a role-based admin panel for user management and CRUD operations.', 'React.js,PostgreSQL,FastAPI', null, 'https://mibs.netaihub.tech/'),
  P('ML · Healthcare', 'Heart Attack Prediction System', 'Machine learning app using Logistic Regression and Decision Trees to predict heart attack risk, with a Tkinter interface.', 'Python,Scikit-learn,Tkinter', 'heart_attack_predictor_ml'),
  P('AI · Sustainability', 'AI Food Surplus Tracker', 'Donation-routing platform for surplus food with computer-vision-based freshness classification.', 'React,FastAPI,PostgreSQL,Computer Vision', 'Surplus_Food_Tracker'),
  P('Hackathon', 'Stack It — Odoo Hackathon', 'Collaborative Q&A platform for developers to share knowledge, ask questions, and grow together — built during an Odoo hackathon.', 'Python,Odoo', 'stackit-odoo'),
  P('Creative', "Mother's Day Game", 'A heartfelt interactive game blending creativity with code to create a memorable personal digital experience.', 'JavaScript,HTML,CSS', 'mother-s_day_game'),
]

function ProjCard({ project, index }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.style.opacity = '0'
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setTimeout(() => { el.style.opacity = '1' }, (index % 3) * 90)
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref} className="pf-card">
      <div className="pf-meta">
        <span style={{ color: 'var(--accent)' }}>{String(index + 1).padStart(2, '0')}</span>
        <span>{project.type}</span>
      </div>
      <h3 className="pf-name">{project.name}</h3>
      <p className="pf-desc">{project.desc}</p>
      <div className="pf-stack">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
      <div className="pf-links">
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live Demo ↗</a>}
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="projects" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <span className="section-tag">// 04 — Projects</span>
        <h2 className="section-title">Featured Projects</h2>
        <div className="pf-grid">{PROJECTS.map((p, i) => <ProjCard key={p.name} project={p} index={i} />)}</div>
      </div>
      <style>{`
        .pf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,295px),1fr));gap:1.15rem}
        .pf-card{background:var(--bg-tertiary);border:1.5px solid var(--border2);padding:1.35rem;display:flex;flex-direction:column;gap:.55rem;transform:rotate(-.4deg);transition:all .3s}
        .pf-card:nth-child(even){transform:rotate(.4deg)}
        .pf-card:hover{transform:translate(-3px,-5px);border-color:var(--accent);box-shadow:var(--shadow)}
        .pf-meta{display:flex;justify-content:space-between;font:.6rem ${mono};color:var(--text-secondary);text-transform:uppercase}
        .pf-name{font-size:.97rem;color:var(--text-primary);line-height:1.25}
        .pf-desc{font-size:.8rem;color:var(--text-secondary);line-height:1.7;flex:1}
        .pf-stack{display:flex;flex-wrap:wrap;gap:.3rem}
        .pf-stack span{font:.58rem ${mono};padding:.12rem .4rem;background:var(--bg-primary);border:1px solid var(--border2);color:var(--text-secondary)}
        .pf-links{display:flex;gap:1rem;padding-top:.7rem;border-top:1px solid var(--border)}
        .pf-links a{font:.65rem ${mono};color:var(--accent);text-transform:uppercase;text-decoration:none;padding:.25rem 0}
        .pf-links a:hover{text-decoration:underline}
      `}</style>
    </section>
  )
}
