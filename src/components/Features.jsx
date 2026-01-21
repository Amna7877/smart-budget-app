import { FaChartPie, FaUsers, FaSave } from "react-icons/fa";

const Features = () => {
  return (
    <section className="features-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Why SmartBudget?</h2>
          <p className="section-subtitle">
            Everything you need to manage your finances smartly
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card">
              <FaChartPie size={40} className="feature-icon" />
              <h5>Track Expenses</h5>
              <p>
                Monitor where your money goes with clear insights and charts.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <FaUsers size={40} className="feature-icon" />
              <h5>Multiple Modes</h5>
              <p>
                Perfect for couples, families, or personal budgeting needs.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <FaSave size={40} className="feature-icon" />
              <h5>Save Smarter</h5>
              <p>
                Set goals, save efficiently, and plan your future confidently.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
