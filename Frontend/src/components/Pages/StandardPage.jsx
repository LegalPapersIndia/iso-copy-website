// src/components/Pages/StandardPage.jsx
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaChevronRight,
  FaFire,
  FaInfoCircle,
  FaPhoneAlt,
} from "react-icons/fa";
import { isoServices, getServiceBySlug } from "../../data/isoServices";
import { standardsContent, getStandardPath } from "../../data/standardsContent";

const PHONE_DISPLAY = "+91-9211037448";
const PHONE_LINK = "tel:+919211037448";

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
      <span className="inline-block rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl md:text-4xl">
        {title}
      </h2>
      <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
      {subtitle && (
        <p className="mt-5 text-base text-slate-600 md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

export default function StandardPage() {
  const { slug } = useParams();
  const [openFaq, setOpenFaq] = useState(0);

  const content = standardsContent[slug];
  const service = getServiceBySlug(slug);
  const applyLink = `/apply?service=${slug}`;

  /* ---------- Page nahi mila / abhi ban raha hai ---------- */
  if (!content) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <h1 className="text-2xl font-extrabold text-brand-900">
            {service ? `${service.code} page coming soon` : "Standard not found"}
          </h1>
          <p className="mt-3 text-slate-600">
            {service
              ? "The detailed page for this standard is being prepared. You can still apply right now."
              : "We could not find the page you are looking for."}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {service && (
              <Link
                to={applyLink}
                className="rounded-lg bg-accent-500 px-6 py-3 font-bold text-brand-950 transition-colors hover:bg-accent-400"
              >
                Apply Now
              </Link>
            )}
            <Link
              to="/#services"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              View All Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const Icon = service?.icon;
  const code = service?.code || slug;

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-linear-to-br from-brand-950 via-brand-900 to-brand-700">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="container relative mx-auto px-4 pb-14 pt-6 sm:px-6 md:pb-20 md:pt-8 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-brand-200 sm:text-sm"
          >
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <FaChevronRight size={9} className="text-brand-300" />
            <Link to="/#services" className="transition-colors hover:text-white">
              Standards
            </Link>
            <FaChevronRight size={9} className="text-brand-300" />
            <span className="text-white">{code}</span>
          </nav>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Left */}
            <div className="lg:col-span-3">
              {content.badge && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-400/40 bg-accent-400/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-accent-300 sm:text-xs">
                  <FaFire size={11} />
                  {content.badge}
                </span>
              )}

              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {content.headline}
              </h1>
              <p className="mt-2 text-lg font-semibold text-accent-400">
                {content.fullName}
              </p>
              <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-200 md:text-lg">
                {content.tagline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={applyLink}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-7 py-3.5 font-bold text-brand-950 shadow-lg shadow-accent-500/20 transition-all hover:-translate-y-0.5 hover:bg-accent-400"
                >
                  Apply for {code}
                  <FaArrowRight size={13} />
                </Link>
                <a
                  href={PHONE_LINK}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-brand-900"
                >
                  <FaPhoneAlt size={13} />
                  Talk to an Expert
                </a>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-brand-100 sm:text-sm">
                {["100% Online Process", "Expert Documentation Support", "PAN India Service"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <FaCheckCircle className="text-accent-400" size={14} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: at a glance card */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-white/50 sm:p-7">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                  {Icon && (
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-900 text-accent-400">
                      <Icon size={26} />
                    </span>
                  )}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-accent-700">
                      At a glance
                    </p>
                    <p className="text-xl font-extrabold text-brand-900">{code}</p>
                  </div>
                </div>

                <dl className="divide-y divide-slate-100">
                  {content.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-4"
                    >
                      <dt className="text-sm font-semibold text-slate-500">
                        {fact.label}
                      </dt>
                      <dd className="text-sm font-bold text-brand-900 sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to={applyLink}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-900 py-3.5 font-bold text-white transition-colors hover:bg-brand-800"
                >
                  Start Application
                  <FaArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= UPDATE NOTE ================= */}
      {content.updateNote && (
        <div className="bg-slate-50 px-4 pt-8 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="flex items-start gap-3 rounded-xl border border-accent-200 bg-accent-50 p-4 text-sm text-accent-700 md:p-5 md:text-base">
              <FaInfoCircle className="mt-1 shrink-0 text-accent-600" aria-hidden="true" />
              <p>{content.updateNote}</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= ABOUT ================= */}
      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <span className="inline-block rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
                About the Standard
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl md:text-4xl">
                What is {code}?
              </h2>
              <span className="mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 md:text-lg">
                {content.about.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <h3 className="text-lg font-bold text-brand-900">Who needs {code}?</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Suitable for businesses of every size, including:
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {content.whoNeeds.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Benefits"
            title={`Why get ${code} certified?`}
            subtitle="Real business advantages that go beyond a certificate on the wall."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {content.benefits.map((benefit) => {
              const BenefitIcon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-1 bg-brand-700"></div>
                  <div className="p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-accent-400">
                      <BenefitIcon size={20} />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-brand-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CLAUSES ================= */}
      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={content.clausesEyebrow || "Requirements"}
            title={content.clausesTitle || `What does ${code} cover?`}
            subtitle={
              content.clausesSubtitle ||
              "The standard is organised into clear clauses that guide how your system is built."
            }
          />
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:gap-5">
            {content.clauses.map((clause) => (
              <div
                key={clause.no}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-lg font-extrabold text-accent-400">
                  {clause.no}
                </span>
                <div>
                  <h3 className="font-bold text-brand-900">{clause.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {clause.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title={`How to get ${code} certified`}
            subtitle="A simple step-by-step journey, handled by our experts."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {content.process.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 pt-8"
              >
                <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 text-sm font-extrabold text-brand-950 shadow-md">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DOCUMENTS ================= */}
      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Documents"
            title="Documents usually required"
            subtitle="Exact requirements can vary by business type. Our team will confirm the final list."
          />
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
              {content.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-slate-700">
                  <FaCheckCircle className="mt-1 shrink-0 text-accent-500" size={16} />
                  <span className="font-medium">{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-slate-100 pt-4 text-sm text-slate-500">
              See the full category-wise list in the{" "}
              <Link to="/#documents" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-accent-700">
                Documents Required
              </Link>{" "}
              section.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title={`${code} – Frequently Asked Questions`}
          />
          <div className="mx-auto max-w-3xl space-y-3">
            {content.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                    isOpen ? "border-brand-300 shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-bold text-brand-900">{faq.q}</span>
                    <FaChevronDown
                      size={13}
                      className={`shrink-0 text-accent-600 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 leading-relaxed text-slate-600">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA BAND ================= */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="relative container mx-auto overflow-hidden rounded-2xl bg-linear-to-br from-brand-950 via-brand-900 to-brand-700 px-6 py-10 text-center shadow-xl md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl"
          />
          <h2 className="relative text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
            Ready to get <span className="text-accent-400">{code}</span> certified?
          </h2>
          <p className="relative mx-auto mt-3 max-w-2xl text-slate-200 md:text-lg">
            Fill the short application form and our experts will contact you with the next steps.
          </p>
          <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={applyLink}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-8 py-3.5 font-bold text-brand-950 transition-all hover:-translate-y-0.5 hover:bg-accent-400"
            >
              Apply for {code}
              <FaArrowRight size={13} />
            </Link>
            <a
              href={PHONE_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-brand-900"
            >
              <FaPhoneAlt size={13} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* ================= OTHER STANDARDS ================= */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center text-xl font-extrabold text-brand-900 md:text-2xl">
            Explore other standards
          </h2>
          <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2.5">
            {isoServices
              .filter((s) => s.slug !== slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  to={getStandardPath(s.slug)}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-700 hover:bg-brand-900 hover:text-white"
                >
                  {s.code}
                </Link>
              ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
            Private consultancy portal. Portal fees are consultancy charges only;
            certification body / audit fees are extra as applicable.
          </p>
        </div>
      </section>
    </div>
  );
}