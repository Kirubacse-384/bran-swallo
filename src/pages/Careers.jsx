const support = [
  ["Resume and LinkedIn reviews", "One-to-one edits from engineers who hire."],
  ["Mock interviews", "Technical and behavioural rounds with written feedback."],
  ["Hiring partner network", "Introductions to teams hiring junior and mid-level engineers."],
  ["1-on-1 mentorship", "A named mentor for the length of your program."],
];
const stories = [
  ["Rohan Desai", "Backend Engineer", "I spent 3 years in non-technical customer operations. Within 16 weeks of the Full Stack program I landed a backend engineer offer."],
  ["Ananya Gupta", "Cloud Engineer", "The integration tools and live mentoring made all the difference. In interviews I could talk about Kubernetes clusters I had deployed myself."],
  ["Karthik Reddy", "Data Analyst", "Career guidance counsellors reviewed my GitHub and resume. I got 4 interview calls within 3 weeks of my capstone demo."],
];

export default function Careers({ onEnquire }) {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Careers</h1>
        <p className="lead">Placement support starts in week one, not after the course ends.</p>
        <div className="grid g2">
          {support.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
        <h2 className="mt">Real stories</h2>
        <div className="grid g3">
          {stories.map(([n, r, q]) => (
            <figure className="card quote" key={n}>
              <blockquote>{q}</blockquote>
              <figcaption><strong>{n}</strong><br />{r}</figcaption>
            </figure>
          ))}
        </div>
        <button className="btn btn-mint" onClick={onEnquire}>Talk to a career advisor</button>
      </div>
    </section>
  );
}