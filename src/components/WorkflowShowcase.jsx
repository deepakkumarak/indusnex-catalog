import { ArrowRight, Factory } from "lucide-react";
import { Link } from "react-router-dom";
import { bottlingWorkflow } from "../data/workflowData";
import "./WorkflowShowcase.css";

export default function WorkflowShowcase() {
  return (
    <section className="workflow-band workflow-showcase">
      <div className="container workflow-showcase__inner">
        <div className="workflow-showcase__intro">
          <span className="eyebrow">FROM INDIVIDUAL MACHINES TO COMPLETE LINES</span>
          <h2>
            One production goal.
            <br />
            <em>A connected solution.</em>
          </h2>
          <p>
            Tell us what you manufacture, the output you need and where your
            process needs support. We can help you explore a combination of
            machines for your workflow.
          </p>
          <Link to="/contact" className="button button-light workflow-showcase__cta">
            Discuss your production line <ArrowRight size={17} />
          </Link>
        </div>

        <div className="workflow-showcase__panel">
          <div className="workflow-showcase__panel-heading">
            <span className="workflow-showcase__panel-icon" aria-hidden="true">
              <Factory size={21} />
            </span>
            <div>
              <strong>Example production workflow</strong>
              <span>Bottling line · An illustrative sequence from bottle handling to packing</span>
            </div>
          </div>

          <div className="workflow-showcase__steps" aria-label="Six stages of an example bottling production workflow">
            {bottlingWorkflow.map((step, index) => (
              <article className="workflow-showcase__step" key={step.id}>
                <div className="workflow-showcase__step-heading">
                  <span className="workflow-showcase__number">{step.number}</span>
                  <h3>{step.title}</h3>
                </div>
                <div className="workflow-showcase__illustration">
                  <img src={step.image} alt={step.imageAlt} loading="lazy" />
                </div>
                <p>{step.description}</p>
                {index < bottlingWorkflow.length - 1 && (
                  <span className="workflow-showcase__connector" aria-hidden="true">
                    <ArrowRight size={20} strokeWidth={2.7} />
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
