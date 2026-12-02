// src/components/Sections/ServicesHero.jsx
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaFire } from "react-icons/fa";
import { isoServices, otherService } from "../../data/isoServices";

const trustPoints = [
  "100% Online Process",
  "Expert Documentation Support",
  "PAN India Service",
];

function ServiceCard({ service, isOther = false }) {
  const Icon = service.icon;

  return (
    <Link
      to={`/apply?service=${service.slug}`}
      aria-label={`Apply for ${service.code} – ${service.title}`}
      className={`group relative flex h-full flex-col rounded-xl p-3.5 sm:p-4 shadow-lg shadow-brand-950/20 ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400
        ${isOther ? "bg-accent-50 ring-accent-200" : "bg-white ring-white/60"}`}
    >
      {/* Hot badge */}
      {service.hot && (
        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-accent-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-950 shadow-sm">
          <FaFire size={8} />
          Hot
        </span>
      )}

      {/* Icon */}
      <div
        className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg ring-1 transition-colors duration-300
          ${
            isOther
              ? "bg-accent-100 text-accent-700 ring-accent-200 group-hover:bg-accent-500 group-hover:text-brand-950"
              : "bg-brand-50 text-brand-700 ring-brand-100 group-hover:bg-brand-900 group-hover:text-accent-400"
          }`}
      >
        <Icon size={20} />
      </div>

      {/* Text */}
      <h3 className="mt-3 text-base sm:text-lg font-extrabold leading-tight tracking-tight text-brand-900">
        {service.code}
      </h3>
      <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-700">
        {service.title}
      </p>
      <p className="mt-1.5 line-clamp-2 text-[11px] sm:text-xs leading-snug text-slate-500">
        {service.desc}
      </p>

      {/* CTA */}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs sm:text-sm font-bold text-accent-700 transition-colors group-hover:text-brand-900">
        {isOther ? "Choose in form" : "Apply Now"}
        <FaArrowRight
          size={11}
          className="transition-transform duration-300 group-hover:translate-x-1.5"
        />
      </span>
    </Link>
  );
}

export default function ServicesHero() {
  return (
    <section
      id="services"
      className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-6 md:pt-8"
    >
      <div className="relative mx-auto max-w-screen-2xl overflow-hidden rounded-2xl bg-linear-to-br from-brand-950 via-brand-900 to-brand-700 shadow-xl ring-1 ring-slate-900/10">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl"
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

        <div className="relative px-4 py-10 sm:px-8 md:px-12 md:py-14">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-accent-400/40 bg-accent-400/10 px-4 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-accent-300">
              Choose Your Standard
            </span>

            <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white">
              Get ISO Certified Online —{" "}
              <span className="text-accent-400">Select Your Standard</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base md:text-lg font-medium text-slate-200">
              Pick the certification you need and continue to a short
              application form. Our experts handle documentation, audit
              support and certificate issuance.
            </p>

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-brand-100">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <FaCheckCircle className="text-accent-400" size={14} />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* 15 cards: desktop 5x3, tablet 3x5, mobile 2 col */}
          <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {isoServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Other card - last row, beech me */}
          <div className="mt-3 sm:mt-4 flex justify-center">
            <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/5">
              <ServiceCard service={otherService} isOther />
            </div>
          </div>

          {/* Compliance note */}
          <p className="mt-8 text-center text-[11px] sm:text-xs font-medium leading-relaxed text-brand-200">
            Private consultancy portal. Portal fees are consultancy charges
            only; certification body / audit fees are extra as applicable.
          </p>
        </div>
      </div>
    </section>
  );
}