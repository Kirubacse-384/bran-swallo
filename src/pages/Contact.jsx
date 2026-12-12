import { useEffect, useRef, useState } from "react";

const interests = ["AI Full Stack Engineer", "Forward Deployed Engineer", "Data Analytics", "Cybersecurity", "Playwright Test Automation", "Not sure yet"];

/* The popup. Opened from the header "Contact" button. */
export function ContactModal({ onClose }) {
  const [sent, setSent] = useState(false);
  const first = useRef(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    // TODO: send new FormData(e.target) to your backend or an email service
    setSent(true);
  };

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="enq-title">
        <button className="modal-x" aria-label="Close" onClick={onClose}>×</button>
        {sent ? (
          <div className="sent">
            <h2 id="enq-title">Enquiry sent</h2>
            <p>Thanks. An advisor will reach out within one working day.</p>
            <button className="btn btn-mint" onClick={onClose}>Back to site</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 id="enq-title">Send an enquiry</h2>
            <p className="muted">Tell us what you're aiming for and we'll suggest a track.</p>
            <label>Full name<input ref={first} name="name" required autoComplete="name" /></label>
            <div className="two">
              <label>Email<input type="email" name="email" required autoComplete="email" /></label>
              <label>Phone<input type="tel" name="phone" autoComplete="tel" /></label>
            </div>
            <label>Program of interest
              <select name="program" defaultValue="">
                <option value="" disabled>Choose one</option>
                {interests.map((i) => <option key={i}>{i}</option>)}
              </select>
            </label>
            <label>Message<textarea name="message" rows="3" /></label>
            <button className="btn btn-mint" type="submit">Send enquiry</button>
          </form>
        )}
      </div>
    </div>
  );
}

/* The /contact page. Keeps the footer and offers the popup. */
export default function Contact({ onEnquire }) {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Talk to an advisor</h1>
        <p className="lead">Book a free 30-minute session or send us a question. We reply within one working day.</p>
        <div className="grid g3">
          <div className="card"><h3>Email</h3><p>hello@barnswallo.com</p></div>
          <div className="card"><h3>Phone</h3><p>+91 00000 00000<br />Mon to Sat, 9am to 6pm</p></div>
          <div className="card"><h3>Campus</h3><p>Puducherry, India<br />Live and offline batches</p></div>
        </div>
        <button className="btn btn-mint" onClick={onEnquire}>Send an enquiry</button>
      </div>
    </section>
  );
}