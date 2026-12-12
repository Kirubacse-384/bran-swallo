const items = [
  ["Roadmaps", "Week-by-week learning plans for each program."],
  ["Tech talks and demos", "Recordings from mentors and past capstone showcases."],
  ["Resume templates", "Formats that recruiters in India and abroad actually read."],
  ["Community sessions", "Open Q&A with alumni and hiring managers every month."],
  ["Interview question bank", "Real questions grouped by role and difficulty."],
  ["Student portal", "Your batch schedule, recordings and assignments."],
];

export default function Resources() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Resources</h1>
        <p className="lead">Free material to start before you enrol.</p>
        <div className="grid g3">
          {items.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}