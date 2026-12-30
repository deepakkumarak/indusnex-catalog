import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Trash2, ClipboardList } from "lucide-react";
import { products } from "../data/catalog";
import { siteConfig } from "../config/siteConfig";
import { openWhatsApp } from "../utils/whatsapp";

export default function Enquiry({ selected, onToggle }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const [emailTouched, setEmailTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);

  const chosen = products.filter((p) => selected.includes(p.id));

  // EMAIL VALIDATION
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

  const showEmailError = emailTouched && !isEmailValid;

  // PHONE VALIDATION
  // Accepts international formats with +, spaces, hyphens and brackets.
  // Requires between 7 and 15 digits.
  const phoneDigits = form.phone.replace(/\D/g, "");

  const isPhoneValid =
    /^\+?[0-9\s().-]+$/.test(form.phone.trim()) &&
    phoneDigits.length >= 7 &&
    phoneDigits.length <= 15;

  const showPhoneError = phoneTouched && !isPhoneValid;

  // ENABLE WHATSAPP ONLY WHEN ALL FIELDS ARE VALID
  const isFormComplete =
    form.name.trim() !== "" &&
    form.company.trim() !== "" &&
    isEmailValid &&
    isPhoneValid &&
    form.message.trim() !== "";

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  function submit(e) {
    e.preventDefault();

    if (!isFormComplete) return;

    const lines = [
      `Hello ${siteConfig.company.name},`,
      chosen.length
        ? "I would like to enquire about the following machinery:"
        : "I would like to make a general enquiry.",
    ];

    if (chosen.length) {
      lines.push("", ...chosen.map((p, i) => `${i + 1}. ${p.name}`));
    }

    lines.push(
      "",
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Requirements: ${form.message}`,
    );

    openWhatsApp(lines.join("\n"));
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">YOUR REQUIREMENT</span>

          <h1>
            Build your <em>enquiry.</em>
          </h1>

          <p>
            Select one or more machines, or send a general enquiry without
            selecting machinery.
          </p>

          <div className="breadcrumbs">
            <Link to="/">Home</Link> / Enquiry
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container enquiry-layout">
          {/* SELECTED MACHINERY */}
          <div className="enquiry-selection">
            <div className="enquiry-heading">
              <div>
                <span className="eyebrow">SELECTED MACHINERY</span>
                <h2>Your enquiry list</h2>
              </div>

              <span className="count-pill">{chosen.length} selected</span>
            </div>

            {chosen.length ? (
              chosen.map((p) => (
                <div className="selected-machine" key={p.id}>
                  <img src={p.image} alt="" />

                  <div>
                    <strong>{p.name}</strong>
                    <small>{p.category}</small>

                    <Link to={`/machinery/${p.id}`}>View details</Link>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggle(p.id)}
                    aria-label={`Remove ${p.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-selection">
                <span>
                  <ClipboardList size={28} aria-hidden="true" />
                </span>

                <h3>Your list is empty</h3>

                <p>
                  Browse the catalogue and add machines you are interested in.
                </p>

                <Link to="/machinery" className="text-link">
                  Explore machinery <ArrowUpRight size={16} />
                </Link>
              </div>
            )}

            <div className="add-more">
              <Link to="/machinery">＋ Add another machine</Link>
            </div>
          </div>

          {/* CONTACT DETAILS AND ENQUIRY FORM */}
          <form className="enquiry-form" onSubmit={submit} noValidate>
            <span className="eyebrow">YOUR CONTACT DETAILS</span>

            <h2>How can we reach you?</h2>

            <p>
              Complete the details below. WhatsApp will open with your enquiry
              ready to send.
            </p>

            {/* FULL NAME */}
            <label>
              Full name *
              <input
                required
                name="name"
                value={form.name}
                onChange={change}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>

            {/* COMPANY */}
            <label>
              Company name *
              <input
                required
                name="company"
                value={form.company}
                onChange={change}
                placeholder="Your organisation"
                autoComplete="organization"
              />
            </label>

            <div className="form-row">
              {/* EMAIL */}
              <label>
                Email address *
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={change}
                  onBlur={() => setEmailTouched(true)}
                  placeholder="name@company.com"
                  autoComplete="email"
                  aria-invalid={showEmailError}
                  aria-describedby={showEmailError ? "email-error" : undefined}
                  className={showEmailError ? "field-invalid" : ""}
                />
                {showEmailError && (
                  <small id="email-error" className="field-error" role="alert">
                    {form.email.trim()
                      ? "Please enter a valid email address."
                      : "Email address is required."}
                  </small>
                )}
              </label>

              {/* PHONE */}
              <label>
                Phone number *
                <input
                  required
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={change}
                  onBlur={() => setPhoneTouched(true)}
                  placeholder="+91"
                  autoComplete="tel"
                  inputMode="tel"
                  aria-invalid={showPhoneError}
                  aria-describedby={showPhoneError ? "phone-error" : undefined}
                  className={showPhoneError ? "field-invalid" : ""}
                />
                {showPhoneError && (
                  <small id="phone-error" className="field-error" role="alert">
                    {form.phone.trim()
                      ? "Enter a valid phone number containing 7 to 15 digits."
                      : "Phone number is required."}
                  </small>
                )}
              </label>
            </div>

            {/* REQUIREMENTS */}
            <label>
              Tell us about your requirement *
              <textarea
                required
                name="message"
                value={form.message}
                onChange={change}
                rows="4"
                placeholder="Product, capacity, output, production line requirements..."
              />
            </label>

            {/* ALWAYS VISIBLE – ENABLED ONLY WHEN FORM IS COMPLETE */}
            <button
              className="button button-primary submit-button"
              type="submit"
              disabled={!isFormComplete}
            >
              Continue on WhatsApp
              <ArrowUpRight size={17} />
            </button>

            {!isFormComplete && (
              <small className="form-hint">
                Please complete all required fields to continue.
              </small>
            )}

            {!chosen.length && (
              <small className="form-hint">
                You can send a general enquiry without selecting a machine.
              </small>
            )}

            <small className="form-privacy">
              By continuing, you will open WhatsApp to review and send your
              enquiry.
            </small>
          </form>
        </div>
      </section>
    </>
  );
}
