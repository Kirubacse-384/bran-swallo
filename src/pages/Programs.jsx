import { useState } from "react";

export const programs = [
  { name: "AI Full Stack Engineer", about: "Build, evaluate and deploy web apps powered by large language models.", stack: ["React", "Node.js APIs", "PostgreSQL", "Vector DBs"], roles: "AI Full Stack Developer, Applied AI Engineer", fee: "₹70,000" },
  { name: "Forward Deployed Engineer", about: "Turn a customer's problem into a scoped, deployed, measurable solution.", stack: ["Rapid prototyping", "API and webhooks", "ERP / CRM connectors"], roles: "Solutions Engineer, Implementation Specialist", fee: "₹70,000" },
  { name: "Data Analytics", about: "Clean, model and present data so teams can act on it.", stack: ["SQL", "Python", "Power BI", "Statistics"], roles: "Data Analyst, BI Analyst", fee: "₹55,000" },
  { name: "Cybersecurity", about: "Find and fix weaknesses in networks, apps and cloud setups.", stack: ["Networking", "Linux", "Pen testing", "SOC tooling"], roles: "SOC Analyst, Security Associate", fee: "₹60,000" },
  { name: "Playwright Test Automation", about: "Write reliable end-to-end tests and run them in CI.", stack: ["Playwright", "TypeScript", "CI pipelines"], roles: "QA Automation Engineer, SDET", fee: "₹45,000" },
];

export function ProgramCard({ p, months, onEnquire }) {
  return (
    <article className="card program">
      <h3>{p.name}</h3>
      <p>{p.about}</p>
      <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
      <dl className="facts">
        <div><dt>Duration</dt><dd>{months} months</dd></div>
        <div><dt>Mode</dt><dd>Online and offline</dd></div>
        <div><dt>Level</dt><dd>Beginner to experienced</dd></div>
        <div><dt>Projects</dt><dd>Capstone and live demos</dd></div>
      </dl>
      <p className="small"><strong>Fee from {p.fee}</strong> incl. tax. Target roles: {p.roles}.</p>
      <button className="btn btn-ink" onClick={onEnquire}>Enquire about this program</button>
    </article>
  );
}

export default function Programs({ onEnquire }) {
  const [months, setMonths] = useState(3);
  return (
    <section className="section">
      <div className="wrap">
        <h1>Programs</h1>
        <p className="lead">Every program runs as a 3-month or 6-month track. The longer track adds a second capstone and more mentor time.</p>
        <div className="seg" role="tablist">
          {[3, 6].map((m) => (
            <button key={m} role="tab" aria-selected={months === m} className={months === m ? "on" : ""} onClick={() => setMonths(m)}>
              {m}-month track
            </button>
          ))}
        </div>
        <div className="grid g3">
          {programs.map((p) => <ProgramCard key={p.name} p={p} months={months} onEnquire={onEnquire} />)}
        </div>
      </div>
    </section>
  );
}