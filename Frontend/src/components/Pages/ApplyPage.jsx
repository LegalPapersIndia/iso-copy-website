// src/components/Pages/ApplyPage.jsx
import { Link, useSearchParams } from "react-router-dom";
import { FaCheck, FaChevronRight, FaExchangeAlt, FaLock } from "react-icons/fa";
import ISORegistrationForm from "../Form/RegistrationForm";
import InstructionsSidebar from "../Form/InstructionsSidebar";
import { getServiceBySlug } from "../../data/isoServices";

const steps = ["Select Service", "Fill Application", "Payment"];
const CURRENT_STEP = 1; // 0 = Select Service, 1 = Fill Application, 2 = Payment

export default function ApplyPage() {
  const [searchParams] = useSearchParams();
  const serviceSlug = searchParams.get("service") || "";
  const type = searchParams.get("type") || "";

  const service = getServiceBySlug(serviceSlug);
  const isRenewal = type === "renewal";
  const hasSpecificService = service && service.slug !== "other";
  const Icon = service?.icon;

  const heading = isRenewal
    ? "ISO Certification Renewal"
    : hasSpecificService
    ? `Apply for ${service.code} Certification`
    : "ISO Certification Application";

  return (
    <div className="pb-12 md:pb-16">
      {/* Top band */}
      <section className="relative overflow-hidden bg-linear-to-br from-brand-950 via-brand-900 to-brand-700">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl"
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

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 md:pt-8 md:pb-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-brand-200"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <FaChevronRight size={9} className="text-brand-300" />
            <span className="text-white">Apply</span>
          </nav>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Heading */}
            <div className="max-w-2xl">
              <span className="block mb-3 h-1 w-12 rounded-full bg-accent-400"></span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-white">
                {heading}
              </h1>
              <p className="mt-3 text-sm sm:text-base font-medium text-slate-200">
                Fill in your business details below. Our expert team will
                contact you to guide documentation, audit and certificate
                issuance.
              </p>
            </div>

            {/* Selected service */}
            <div className="w-full lg:w-auto lg:min-w-[340px] rounded-xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-300">
                Selected Service
              </p>

              {service ? (
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-400 text-brand-950">
                    <Icon size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-extrabold leading-tight text-white">
                      {service.code}
                    </p>
                    <p className="truncate text-sm font-medium text-brand-100">
                      {service.title}
                    </p>
                  </div>
                  <Link
                    to="/#services"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-brand-900"
                  >
                    <FaExchangeAlt size={10} />
                    Change
                  </Link>
                </div>
              ) : (
                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-brand-100">
                    Choose your ISO standard in the form below.
                  </p>
                  <Link
                    to="/#services"
                    className="shrink-0 rounded-md border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-brand-900"
                  >
                    View Services
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Progress steps */}
          <ol className="mt-8 flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold">
            {steps.map((label, index) => {
              const done = index < CURRENT_STEP;
              const active = index === CURRENT_STEP;
              return (
                <li key={label} className="flex items-center gap-2 sm:gap-4">
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[11px] sm:text-xs font-bold
                        ${
                          done
                            ? "bg-accent-400 text-brand-950"
                            : active
                            ? "bg-white text-brand-900"
                            : "bg-white/15 text-brand-200"
                        }`}
                    >
                      {done ? <FaCheck size={10} /> : index + 1}
                    </span>
                    <span
                      className={`${
                        active || done ? "text-white" : "text-brand-300"
                      } ${active ? "" : "hidden sm:inline"}`}
                    >
                      {label}
                    </span>
                  </span>
                  {index < steps.length - 1 && (
                    <span className="h-px w-5 sm:w-12 bg-white/25"></span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Form + Sidebar (band ke upar overlap) */}
      <div className="relative -mt-12 md:-mt-14 px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-screen-2xl">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2">
              {/* key: service/type badle to form naye sire se load ho */}
              <ISORegistrationForm key={`${serviceSlug}-${type}`} />
            </div>
            <div className="lg:col-span-1">
              <InstructionsSidebar />
            </div>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-medium text-slate-500">
            <FaLock size={11} className="text-brand-600" />
            Your details are used only to process your ISO certification request.
          </p>
        </div>
      </div>
    </div>
  );
}