import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Programs from "./pages/Programs.jsx";
import Learning from "./pages/Learning.jsx";
import Careers from "./pages/Careers.jsx";
import Resources from "./pages/Resources.jsx";
import Contact, { ContactModal } from "./pages/contact.jsx";

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const { pathname } = useLocation();

  // scroll to top on every page change
 useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const open = () => setEnquiryOpen(true);

  return (
    <>
      <Navbar onContact={open} />
      <main>
        <Routes>
          <Route path="/" element={<Home onEnquire={open} />} />
          <Route path="/programs" element={<Programs onEnquire={open} />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/careers" element={<Careers onEnquire={open} />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact onEnquire={open} />} />
        </Routes>
      </main>
      <Footer />
      {enquiryOpen && <ContactModal onClose={() => setEnquiryOpen(false)} />}
    </>
  );
}