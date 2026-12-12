const steps = [
  ["Core foundations", "Logic, data structures and algorithmic thinking, with daily mentoring."],
  ["Architecture and stacks", "Full-stack apps built with current frameworks, secure microservices and databases."],
  ["Capstone building", "Work in agile sprints on an enterprise-style project reviewed by principal tech leads."],
  ["Placement flight", "Portfolio polish, rigorous mock interviews and introductions to hiring partners."],
];
const modes = [
  ["Learn by doing", "Most of every week is hands-on projects and real-world assignments."],
  ["AI-assisted practice", "AI tools give you faster feedback and personalised exercises."],
  ["Flexible schedules", "Pick online or offline batches that fit around work or college."],
];

export default function Learning() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>How you learn at BarnSwallo</h1>
        <p className="lead">A four-stage workflow that takes you from fundamentals to production-grade engineering.</p>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
        <div className="grid g3">
          {modes.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}