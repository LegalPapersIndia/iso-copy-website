// src/components/Pages/About.jsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaCertificate,
  FaBuilding,
  FaChalkboardTeacher,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
  FaShieldAlt,
  FaHandshake,
  FaQuoteLeft,
  FaInfoCircle,
  FaArrowRight,
  FaMapMarkedAlt,
  FaClipboardList,
  FaFileAlt,
  FaSearch,
  FaSyncAlt,
} from "react-icons/fa";

const COMPANY = "EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED";

/* ---------- Scroll reveal (halka fade-up animation) ---------- */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Section heading ---------- */
function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-10 md:mb-12">
      <span className="inline-block rounded-full bg-brand-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-700 ring-1 ring-brand-100">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-2xl md:text-4xl font-extrabold tracking-tight text-brand-900">
        {title}
      </h2>
      <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-slate-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ---------- Data ---------- */
const stats = [
  { icon: FaCertificate, value: "8", label: "ISO Standards" },
  { icon: FaHandshake, value: "End-to-End", label: "Support" },
  { icon: FaChalkboardTeacher, value: "Online & Offline", label: "Training" },
  { icon: FaMapMarkedAlt, value: "Pan-India", label: "Service" },
];

const isoSupport = ["Standard selection", "Documentation", "Audit support", "Renewals"];

const standards = [
  { code: "9001", name: "Quality Management" },
  { code: "14001", name: "Environmental Management" },
  { code: "45001", name: "Occupational Health & Safety" },
  { code: "22000", name: "Food Safety Management" },
  { code: "27001", name: "Information Security" },
  { code: "13485", name: "Medical Devices Quality" },
  { code: "50001", name: "Energy Management" },
  { code: "21001", name: "Educational Organizations" },
];

const services = [
  {
    icon: FaUsers,
    title: "ISO Certification",
    desc: "Support for ISO 9001, 14001, 45001, 22000, 27001, 13485, 50001 and 21001 — standard selection, documentation, audit support, and renewals.",
    points: ["Standard selection", "Documentation", "Audit support", "Renewals"],
  },
  {
    icon: FaCertificate,
    title: "Other Registrations",
    desc: "Assistance with GST, FSSAI, IEC and other business registrations to strengthen your business credibility.",
    points: ["GST", "FSSAI", "IEC", "Other business registrations"],
  },
  {
    icon: FaBuilding,
    title: "Company Incorporation",
    desc: "Hassle-free registration of Private Limited Company, LLP, One Person Company (OPC), and other business structures with full documentation support.",
    points: ["Private Limited Company", "LLP", "One Person Company (OPC)", "Other business structures"],
  },
  {
    icon: FaChalkboardTeacher,
    title: "Training & Webinars",
    desc: "ISO awareness, internal audit training, documentation workshops, and business skill development programs through live webinars and offline classes.",
    points: ["ISO awareness", "Internal audit training", "Documentation workshops", "Business skill development"],
  },
];

const journey = [
  { icon: FaClipboardList, title: "Choose the Standard", desc: "We help you select the right ISO standard for your business." },
  { icon: FaFileAlt, title: "Prepare Documentation", desc: "Our team supports you in preparing the required documentation." },
  { icon: FaSearch, title: "Audit Support", desc: "Guidance and support so you are ready for the audit." },
  { icon: FaSyncAlt, title: "Renewals", desc: "Support to keep your certification up to date." },
];

const whyPoints = [
  { icon: FaUsers, title: "Expert Team", text: "Experienced professionals who stay updated with the latest ISO standards and requirements." },
  { icon: FaShieldAlt, title: "End-to-End Support", text: "From standard selection and documentation to audit support and renewals." },
  { icon: FaChalkboardTeacher, title: "Flexible Training", text: "Learn ISO and business skills through convenient online webinars or offline sessions." },
  { icon: FaMapMarkedAlt, title: "Pan-India Service", text: "Supporting businesses across every state in India." },
];

export default function ISOAboutUsPage() {
  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 text-white">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-600 via-accent-500 to-accent-300"></div>

        {/* decoration */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-brand-700/40 blur-3xl"></div>
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        ></div>

        <div className="relative container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:pt-20 md:pb-32 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold ring-1 ring-white/20 backdrop-blur-sm">
            <FaShieldAlt className="text-accent-400" aria-hidden="true" />
            Private Consultancy • Pan-India Service
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-accent-300 to-accent-400 bg-clip-text text-transparent">
              {COMPANY}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base md:text-lg text-slate-200 leading-relaxed">
            Your trusted private consultancy partner for ISO Certification, Compliance, Business
            Registrations, Company Incorporation &amp; Professional Training.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-7 py-3.5 font-semibold text-brand-950 shadow-lg shadow-accent-500/30 transition-all duration-200 hover:bg-accent-400 hover:-translate-y-0.5"
            >
              Contact Us <FaArrowRight className="text-sm" aria-hidden="true" />
            </Link>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-7 py-3.5 font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:-translate-y-0.5"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ================= STATS ================= */}
        <Reveal className="relative z-10 -mt-12 md:-mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 text-center shadow-lg shadow-brand-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <s.icon size={20} aria-hidden="true" />
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-brand-900">{s.value}</p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ================= WHO WE ARE ================= */}
        <section className="py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-10 items-stretch">
            <Reveal className="lg:col-span-3">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm">
                <span className="inline-block rounded-full bg-brand-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-700 ring-1 ring-brand-100">
                  Who We Are
                </span>
                <h2 className="mt-4 text-2xl md:text-3xl font-extrabold tracking-tight text-brand-900">
                  Simplifying ISO Certification &amp; Business Compliance Across India
                </h2>
                <span className="mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>

                <p className="mt-6 text-base md:text-lg leading-relaxed text-slate-600">
                  <strong className="text-brand-900">{COMPANY}</strong> is a professional private
                  consultancy firm specializing in{" "}
                  <strong className="text-brand-900">ISO Certification Support Services</strong>,
                  along with company incorporation, various business registrations, and practical
                  training programs.
                </p>
                <p className="mt-4 text-base md:text-lg leading-relaxed text-slate-600">
                  We help startups, small businesses, and established enterprises understand and
                  get ready for ISO standards with ease. From choosing the right standard and
                  preparing documentation to audit support and renewals — our expert team provides
                  complete end-to-end guidance.
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-2" delay={120}>
              <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-900 to-brand-950 p-6 md:p-8 text-white shadow-lg">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-500/20 blur-2xl"></div>
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                    <FaCertificate size={22} className="text-accent-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl md:text-2xl font-bold">ISO Support Includes</h3>
                  <p className="mt-2 text-sm md:text-base text-slate-300">
                    Complete end-to-end guidance, from the first step to renewal.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm md:text-base">
                    {isoSupport.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <FaCheckCircle className="shrink-0 text-accent-400" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= ISO STANDARDS ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <SectionHeading
              eyebrow="ISO Standards"
              title="Standards We Support"
              subtitle="Support for 8 ISO standards — we help you choose the right one for your business."
            />
          </Reveal>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {standards.map((s, i) => (
              <Reveal key={s.code} delay={(i % 4) * 80} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500 hover:shadow-lg">
                  <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100">
                    ISO
                  </span>
                  <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-900">{s.code}</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">{s.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= WHAT WE OFFER ================= */}
        <section id="services" className="scroll-mt-24 pb-14 md:pb-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="What We Offer"
              subtitle="ISO certification, registrations, incorporation and training — everything your business needs."
            />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 90} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="h-1.5 bg-gradient-to-r from-brand-700 to-accent-500"></div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-900 group-hover:text-white">
                      <s.icon size={26} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg md:text-xl font-bold text-brand-900">{s.title}</h3>
                    <p className="mt-2 text-sm md:text-base leading-relaxed text-slate-600">{s.desc}</p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <FaCheckCircle className="mt-0.5 shrink-0 text-accent-600" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= JOURNEY ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="Your ISO Journey With Us"
              subtitle="From choosing the right standard and preparing documentation to audit support and renewals."
            />
          </Reveal>

          <div className="relative">
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-0.5 bg-gradient-to-r from-brand-100 via-accent-300 to-brand-100 lg:block"></div>

            <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {journey.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative mx-auto mb-5 w-fit">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-900 text-white shadow-md ring-4 ring-brand-100">
                        <s.icon size={30} aria-hidden="true" />
                      </div>
                      <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-brand-950 shadow ring-2 ring-white">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-brand-900">{s.title}</h3>
                    <p className="mt-2 text-sm md:text-base leading-relaxed text-slate-600">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 p-6 sm:p-8 md:p-12 text-white shadow-xl">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>
              <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-accent-500/15 blur-3xl"></div>

              <div className="relative">
                <div className="mb-8 md:mb-10 text-center">
                  <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-widest ring-1 ring-white/20">
                    Why Choose Us
                  </span>
                  <h2 className="mt-4 text-2xl md:text-4xl font-extrabold tracking-tight">
                    Why Businesses Choose {COMPANY}
                  </h2>
                  <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
                </div>

                <div className="grid gap-8 lg:grid-cols-5 lg:gap-10 items-stretch">
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
                    {whyPoints.map((w) => (
                      <div
                        key={w.title}
                        className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                          <w.icon size={20} aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                        <p className="mt-1.5 text-sm md:text-base leading-relaxed text-slate-300">{w.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col justify-center rounded-2xl bg-white/5 p-6 md:p-8 ring-1 ring-white/10 backdrop-blur-sm lg:col-span-2">
                    <FaQuoteLeft className="text-3xl text-accent-400" aria-hidden="true" />
                    <p className="mt-4 text-lg md:text-xl italic leading-relaxed text-slate-100">
                      We simplify ISO certification so you can focus on growing your business with
                      confidence and peace of mind.
                    </p>
                    <p className="mt-5 text-sm font-semibold text-accent-300">— Team {COMPANY}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= CONTACT CTA ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="h-1.5 bg-gradient-to-r from-brand-900 via-brand-700 to-accent-500"></div>
              <div className="p-6 sm:p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-brand-900">
                  Ready to Get Started?
                </h2>
                <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
                <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-slate-600">
                  Talk to our team about ISO certification, registrations or training — we're happy to help.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2 max-w-3xl mx-auto">
                  <a
                    href="tel:+919211037448"
                    className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500 hover:shadow-md"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-transform duration-300 group-hover:scale-110">
                      <FaPhoneAlt aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Call Us</span>
                    <span className="font-semibold text-brand-900">+91 9211037448</span>
                  </a>

                  <a
                    href="mailto:info@isoindia-certification.org"
                    className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500 hover:shadow-md"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-transform duration-300 group-hover:scale-110">
                      <FaEnvelope aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email Us</span>
                    <span className="break-all font-semibold text-brand-900">info@isoindia-certification.org</span>
                  </a>
                </div>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-8 py-3.5 text-base md:text-lg font-semibold text-brand-950 shadow-sm shadow-accent-500/30 transition-all duration-200 hover:bg-accent-400 hover:-translate-y-0.5"
                >
                  Visit Our Contact Page <FaArrowRight className="text-sm" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= DISCLAIMER ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <div className="mx-auto flex max-w-3xl items-start gap-4 rounded-2xl border border-accent-500/30 bg-accent-500/10 p-5 md:p-6">
              <FaInfoCircle className="mt-1 shrink-0 text-xl text-accent-600" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-slate-600">
                <strong className="text-brand-900">{COMPANY}</strong> is a{" "}
                <strong className="text-brand-900">private consultancy firm</strong> providing
                professional assistance for ISO certification, compliance, registrations, company
                incorporation, and training programs. We are not affiliated with ISO, the
                Government of India or any certification body. All services are
                consultancy-based.
              </p>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}