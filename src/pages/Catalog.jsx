import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { products, industries, categories } from "../data/catalog";
import { industryDetails } from "../data/industryDetails";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import "../styles/industries.css";

export function Machinery({ selected, onToggle }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All machinery");

  const filtered = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "All machinery" || product.category === category) &&
          `${product.name} ${product.summary} ${product.category}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, category],
  );

  return (
    <>
      <section className="page-hero machinery-page-hero">
        <div className="container">
          <span className="eyebrow">THE MACHINERY CATALOGUE</span>
          <h1>
            Explore our <em>machinery.</em>
          </h1>
          <p>
            Browse equipment by machine type, compare technical details and
            build an enquiry around your production needs.
          </p>
          <div className="breadcrumbs">
            <Link to="/">Home</Link> / Machinery
          </div>
        </div>
      </section>

      <section className="section catalog-section">
        <div className="container">
          <div className="catalog-toolbar">
            <label className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search machinery..."
              />
            </label>
            <label className="filter-box">
              <SlidersHorizontal size={17} />
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option>All machinery</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <span className="result-count">{filtered.length} MACHINES</span>
          </div>

          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                selected={selected.includes(product.id)}
                onToggle={onToggle}
              />
            ))}
          </div>

          {!filtered.length && (
            <div className="empty-state">
              <h3>No matching machinery found</h3>
              <p>Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function Industries() {
  return (
    <>
      <section className="page-hero industry-page-hero">
        <div className="container">
          <span className="eyebrow">INDUSTRY SOLUTIONS</span>
          <h1>
            Machinery for <em>your industry.</em>
          </h1>
          <p>
            Explore how different products, processes and production goals
            connect to the machinery in our catalogue.
          </p>
          <div className="breadcrumbs">
            <Link to="/">Home</Link> / Industries
          </div>
        </div>
      </section>

      <section
        className="industries-detail-list"
        aria-label="Industry solutions"
      >
        <div className="container">
          {industries.map((industry, index) => {
            const detail = industryDetails[industry.id];
            const relatedProducts = products.filter((product) =>
              product.industries?.includes(industry.id),
            );

            if (!detail) return null;

            return (
              <article
                className={`industry-profile${index % 2 === 1 ? " is-reversed" : ""}`}
                id={industry.id}
                key={industry.id}
              >
                <div className="industry-profile__visual">
                  <img
                    src={detail.image}
                    alt={detail.imageAlt}
                    loading="lazy"
                  />
                  <span className="industry-profile__image-caption">
                    {detail.imageCaption}
                  </span>
                </div>

                <div className="industry-profile__content">
                  <span className="eyebrow">
                    INDUSTRY 0{index + 1} · {industry.name.toUpperCase()}
                  </span>
                  <h2>{industry.name}</h2>
                  <p className="industry-profile__lead">{detail.overview}</p>

                  <div className="industry-profile__group">
                    <h3>Typical applications</h3>
                    <div className="industry-profile__chips">
                      {detail.applications.map((application) => (
                        <span
                          className="industry-profile__chip"
                          key={application}
                        >
                          {application}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="industry-profile__group">
                    <h3>Process considerations</h3>
                    <ul className="industry-profile__focus-list">
                      {detail.processFocus.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="industry-profile__group">
                    <div className="industry-profile__machine-heading">
                      <h3>Relevant machinery</h3>
                      <span>{relatedProducts.length} catalogue items</span>
                    </div>

                    {relatedProducts.length > 0 ? (
                      <div className="industry-profile__machines">
                        {relatedProducts.map((product) => (
                          <Link
                            className="industry-machine-link"
                            to={`/machinery/${product.id}`}
                            key={product.id}
                          >
                            <img src={product.image} alt="" loading="lazy" />
                            <span className="industry-machine-link__text">
                              <strong>{product.name}</strong>
                              <small>{product.category}</small>
                            </span>
                            <ArrowUpRight size={17} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="industry-profile__empty">
                        Machinery options for this industry are being prepared.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="workflow-band industry-solutions-cta">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow">FROM MACHINES TO COMPLETE LINES</span>
            <h2>
              Have a specific production goal?
              <br />
              <em>Let's plan the process.</em>
            </h2>
            <p>
              Share your product, pack format and expected output. Explore the
              machinery combinations that may fit your workflow.
            </p>
          </div>
          <Link to="/enquiry" className="button button-light">
            Build an enquiry <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

export function IndustryDetail({ selected, onToggle }) {
  const { id } = useParams();
  const industry = industries.find((item) => item.id === id);
  const items = products.filter((product) => product.industries.includes(id));

  if (!industry) {
    return (
      <div className="container empty-state">
        <h2>Industry not found</h2>
        <Link to="/industries">Browse industries</Link>
      </div>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            INDUSTRY SOLUTIONS / {industry.name.toUpperCase()}
          </span>
          <h1>
            {industry.name} <em>machinery.</em>
          </h1>
          <p>{industry.description}</p>
          <div className="breadcrumbs">
            <Link to="/">Home</Link> / <Link to="/industries">Industries</Link>{" "}
            / {industry.name}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="RELEVANT EQUIPMENT"
            title="Explore suitable machines."
            description="These machines may support your production requirements. Select a machine to review its details."
          />
          <div className="product-grid">
            {items.map((product) => (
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
    </>
  );
}
