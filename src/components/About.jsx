import { FaCheckCircle } from "react-icons/fa";

const About = () => {
  return (
    <section className="container py-5" id="about">
      <div className="row align-items-center">
        
        <div className="col-md-6 mb-4 mb-md-0">
          <h2 className="fw-bold mb-3">About Smart Budget Planner</h2>
          <p className="text-muted">
            Smart Budget Planner ek simple aur powerful app hai jo tumhein
            apni income aur expenses ko easily manage karne mein help karta hai.
          </p>

          <ul className="list-unstyled about-list">
            <li><FaCheckCircle /> Easy expense tracking</li>
            <li><FaCheckCircle /> Clear financial overview</li>
            <li><FaCheckCircle /> Secure & private data</li>
          </ul>
        </div>

        <div className="col-md-6 text-center">
          <img
            src="https://illustrations.popsy.co/gray/finance.svg"
            alt="About illustration"
            className="img-fluid"
            style={{ maxHeight: "300px" }}
          />
        </div>

      </div>
    </section>
  );
};

export default About;
