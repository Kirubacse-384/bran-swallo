import { Link } from "react-router-dom";
import { programs, ProgramCard } from "./programs.jsx";

const why = [
  ["Industry mentors", "Learn directly from engineers with real experience."],
  ["Learn by doing", "Hands-on projects and real-world assignments."],
  ["Build your portfolio", "Create projects that stand out to employers."],
  ["Career guidance", "Resume support, expert advice and interview preparation."],
  ["Learn with AI", "AI-powered tools to learn faster and practise better."],
  ["Flexible learning", "Online and offline modes that fit your life."],
];
const mentors = [
  ["Dr. Priya Sharma", "Lead AI Research Engineer, 9+ yrs", "Hands-on mentoring in LLMs, embeddings and production inference.", ["LLMs", "RAG", "PyTorch"]],
  ["Devon Vance", "Senior Java and React Architect", "Building enterprise Java and reactive microservices that scale.", ["Spring Boot", "React", "Microservices"]],
];
const faqs = [
  ["Which programs does BarnSwallo offer?", "AI Full Stack, Forward Deployed Engineer, Data Analytics, Cybersecurity and Playwright Test Automation."],
  ["Should I choose the 3-month or 6-month track?", "Choose 3 months if you already code and want focus. Choose 6 months if you are starting out or want a second capstone."],
  ["Do I need prior coding experience to join?", "No. Beginner batches start from fundamentals."],
  ["What kind of career guidance is included?", "Resume and LinkedIn reviews, mock interviews and hiring partner introductions."],
  ["What project deliverables will I graduate with?", "A deployed capstone, a documented GitHub portfolio and a live demo."],
];

function FlightPath() {
  return (
    <svg className="path" viewBox="0 0 420 220" role="img" aria-label="Learn, build, then take flight">
      <path className="trail" d="M14 196 C 100 196, 110 90, 205 98 S 330 24, 404 26" />
      {[[14, 196, "Learn"], [205, 98, "Build"], [404, 26, "Fly"]].map(([x, y, t]) => (
        <g key={t}>
          <circle cx={x} cy={y} r="8" />
          <text x={Math.min(Math.max(x, 36), 384)} y={y + 28} textAnchor="middle">{t}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Home({ onEnquire }) {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div>
            <h1>Learn. Build.<br />Take flight.</h1>
            <p className="lead">Practical IT skills with live mentors, real projects and AI-powered learning support, whether you are a student, a fresher or changing careers.</p>
            <div className="row">
              <Link to="/programs" className="btn btn-mint">Explore programs</Link>
              <button className="btn btn-ghost" onClick={onEnquire}>Book a free consultation</button>
            </div>
          </div>
          <FlightPath />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Find the path for your career</h2>
          <p className="lead">Five programs, live online and offline, each offered as a 3-month or 6-month track.</p>
          <div className="grid g3">
            {programs.slice(0, 3).map((p) => <ProgramCard key={p.name} p={p} months="3 or 6" onEnquire={onEnquire} />)}
          </div>
          <Link to="/programs" className="more">See all 5 programs</Link>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>Skills you can actually use</h2>
          <div className="grid g3">
            {why.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Taught by engineers, not academics</h2>
          <div className="grid g2">
            {mentors.map(([n, r, b, tags]) => (
              <article className="card" key={n}>
                <h3>{n}</h3><p className="muted">{r}</p><p>{b}</p>
                <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap narrow">
          <h2>Questions people ask</h2>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap cta">
          <h2>Ready to take flight in your tech career?</h2>
          <p>Join the next cohort. Book a free 30-minute strategy session with an engineering advisor.</p>
          <div className="row">
            <button className="btn btn-mint" onClick={onEnquire}>Book a free consultation</button>
            <Link to="/programs" className="btn btn-ghost">View all programs</Link>
          </div>
        </div>
      </section>
    </>
  );
}