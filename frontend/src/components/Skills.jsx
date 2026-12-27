const mono = "'Space Mono',monospace"

const CATEGORIES = [
  ['Core', 'Programming Languages', 'Python,C++,JavaScript,SQL'],
  ['Backend', 'Backend & Databases', 'FastAPI,REST APIs,PostgreSQL,Redis,ClickHouse,Qdrant'],
  ['AI', 'AI / ML', 'Scikit-learn,Pandas,NumPy,NLP,OCR,Model Training'],
  ['GenAI', 'Generative AI', 'Agentic RAG,Hybrid Search,LangChain,LangGraph,MCP,Embeddings,Prompt Engineering'],
  ['Automation', 'Browser Automation', 'Playwright,Chrome DevTools Protocol,Remote Browser Control'],
  ['Monitoring', 'Observability', 'Structured Logging,Prometheus,Grafana,OpenTelemetry,Langfuse'],
  ['Infrastructure', 'Cloud & DevOps', 'AWS,Docker,Linux,CI/CD,Git,GitHub'],
  ['Human', 'Soft Skills', 'Problem Solving,Creative Thinking,Discipline & Focus,Continuous Learning,Collaboration'],
]

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <span className="section-tag">// 02 — Skills</span>
        <h2 className="section-title">What I Work With</h2>
        <div className="sk-grid">
          {CATEGORIES.map(([tag, title, skills]) => (
            <div key={title} className="sk-card">
              <div className="sk-head"><span>{tag}</span><h3>{title}</h3></div>
              <ul>{skills.split(',').map(s => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .sk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:1rem}
        .sk-card{background:var(--bg-tertiary);border:1.5px solid var(--border2);padding:1.1rem 1.15rem;transition:all .2s}
        .sk-card:hover{border-color:var(--accent);box-shadow:var(--shadow-sm)}
        .sk-head{border-bottom:1px solid var(--border);padding-bottom:.65rem;margin-bottom:.7rem}
        .sk-head span{font:.58rem ${mono};color:var(--accent);text-transform:uppercase;letter-spacing:.12em}
        .sk-head h3{font-size:.82rem;color:var(--text-primary)}
        .sk-card ul{list-style:none;margin:0;padding:0}
        .sk-card li{font-size:.8rem;color:var(--text-secondary);line-height:1.8}
        .sk-card li::before{content:'→ ';color:var(--accent)}
      `}</style>
    </section>
  )
}
