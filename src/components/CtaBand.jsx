import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>Admissions open for 2027–28</h2>
          <p>Science (PCMB, PCMC) & Commerce (EBAC) with integrated IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation coaching.</p>
        </div>
        <div className="cta-band__actions">
          <Link to="/admissions" className="btn btn--gold">Apply Now <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link to="/scholarship-test" className="btn btn--outline-light"><Award size={18} aria-hidden="true" /> Scholarship Test</Link>
        </div>
      </div>
    </section>
  );
}
