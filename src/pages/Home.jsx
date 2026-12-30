import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Settings2,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import { industries, products } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import WorkflowShowcase from "../components/WorkflowShowcase";

export default function Home({ selected, onToggle }) {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              INDUSTRIAL MACHINERY · ENGINEERED FOR PRODUCTION
            </span>
            <h1>
              Machines that move <em>industry</em> forward.
            </h1>
            <p>
              From a single machine to a connected production line, discover
              practical machinery solutions built around your process.
            </p>
            <div className="hero-actions">
              <Link to="/machinery" className="button button-light">
                Explore machinery <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="hero-secondary">
                Discuss your requirement <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <strong>01</strong> Understand your process
              </span>
              <span>
                <strong>02</strong> Find the right equipment
              </span>
              <span>
                <strong>03</strong> Build your production line
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <img
              src="/assets/machine-filling.svg"
              alt="Illustration of industrial filling machinery"
            />
            <div className="hero-float">
              <span className="pulse" /> ENGINEERED SOLUTIONS <b>01 / 04</b>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>FILLING</span>
          <i />
          <span>CAPPING</span>
          <i />
          <span>LABELLING</span>
          <i />
          <span>PACKAGING</span>
          <i />
          <span>LINE INTEGRATION</span>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <span>BUILT AROUND YOUR PRODUCTION NEEDS</span>
          <div>
            <Factory /> Multiple industries
          </div>
          <div>
            <Settings2 /> Flexible configurations
          </div>
          <div>
            <Workflow /> Line-ready solutions
          </div>
          <div>
            <ShieldCheck /> Quality-focused design
          </div>
        </div>
      </section>

      <section className="section industries-section">
        <div className="container">
          <SectionHeading
            eyebrow="INDUSTRIES WE SERVE"
            title="Equipment for the products you make."
            description="Explore machinery solutions across diverse industries. Start with your industry and find equipment suited to your process."
          />

          <div className="industry-grid">
            {industries.map((item, index) => (
              <Link
                to={`/industries/${item.id}`}
                className="industry-card"
                data-industry={item.id}
                key={item.id}
              >
                <span className="industry-number">0{index + 1}</span>
                <span className="industry-icon">{item.icon}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="industry-link">
                  Explore industry <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>

          <div className="industries-explore-row">
            <Link
              to="/industries"
              className="button button-outline industries-explore-button explore-industries-cta"
            >
              Explore Industries <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section products-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="MACHINERY CATALOGUE"
              title="Find the right machine."
              description="Explore selected equipment and discover the specifications that matter to your operation."
            />
            <Link to="/machinery" className="button button-outline">
              View all machinery <ArrowRight size={17} />
            </Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                selected={selected.includes(product.id)}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      </section>

      <WorkflowShowcase />

      <section className="section final-cta">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow">LET'S TALK MACHINERY</span>
            <h2>
              Have a requirement?
              <br />
              Let's find the right fit.
            </h2>
          </div>
          <Link to="/enquiry" className="button button-primary">
            Build an enquiry <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
