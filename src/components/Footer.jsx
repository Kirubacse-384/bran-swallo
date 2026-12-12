import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <h3>BarnSwallo</h3>
          <p>Live and offline technical education for people moving into software, data and security careers.</p>
        </div>
        <div>
          <h4>Programs</h4>
          <Link to="/programs">AI Full Stack Engineer</Link>
          <Link to="/programs">Forward Deployed Engineer</Link>
          <Link to="/programs">Data Analytics</Link>
          <Link to="/programs">Cybersecurity</Link>
        </div>
        <div>
          <h4>Career</h4>
          <Link to="/careers">Placement support</Link>
          <Link to="/careers">Hiring partners</Link>
          <Link to="/resources">Resume reviews</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link to="/contact">Contact us</Link>
          <Link to="/resources">Community sessions</Link>
          <Link to="/learning">How learning works</Link>
        </div>
      </div>
      <div className="wrap foot-base">
        <span>© 2026 BarnSwallo Education. All rights reserved.</span>
        <span>Privacy Policy · Terms of Service</span>
      </div>
    </footer>
  );
}