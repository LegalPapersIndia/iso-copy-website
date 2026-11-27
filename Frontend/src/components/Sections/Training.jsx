// src/components/Sections/Training.jsx

import { 
  FaChalkboardTeacher, 
  FaVideo, 
  FaBalanceScale, 
  FaFileInvoice, 
  FaGlobe, 
  FaClock, 
  FaCertificate, 
  FaCheckCircle, 
  FaFileAlt, 
  FaHandsHelping 
} from 'react-icons/fa';

export default function ISOTrainingWebinarSection() {
  return (
    <section
      id="training"
      className="py-2 md:py-4"
    >
      <div className="w-full">

        {/* Heading with Icon */}
        <div className="text-center mb-12 md:mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-900 rounded-2xl mb-5 shadow-sm">
            <FaChalkboardTeacher className="text-2xl text-white" aria-hidden="true" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-900 mb-4 tracking-tight">
            Training &amp; Webinars
          </h2>
          <div className="w-16 h-1 bg-accent-500 mx-auto mb-5 rounded-full"></div>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
            Expert-led ISO training programs and informative webinars to help organisations 
            understand ISO standards, documentation, internal audits, and certification best practices.
          </p>
        </div>

        {/* Training Programs */}
        <div className="mb-14 md:mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-center text-brand-900 mb-8 md:mb-10 flex items-center justify-center gap-3">
            <FaChalkboardTeacher className="text-accent-600" aria-hidden="true" />
            Our ISO Training Programs
          </h3>

          <div className="grid md:grid-cols-2 gap-5 md:gap-6 lg:gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-brand-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaFileInvoice size={26} aria-hidden="true" title="ISO Awareness" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-brand-900 mb-3">ISO Awareness &amp; Implementation</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                Complete training on ISO standards, choosing the right standard for your business, 
                documentation requirements, and the step-by-step implementation process.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-accent-700">
                <FaClock aria-hidden="true" /> <span>4 Hours • Practical Session</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-brand-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaBalanceScale size={26} aria-hidden="true" title="Internal Audit" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-brand-900 mb-3">Internal Audit Training</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                Hands-on training on planning and conducting internal audits, recording findings, 
                and closing non-conformities before the certification audit.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-accent-700">
                <FaClock aria-hidden="true" /> <span>3.5 Hours • Mock Audit Demo</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-brand-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaGlobe size={26} aria-hidden="true" title="Risk and Process Management" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-brand-900 mb-3">Quality &amp; Risk Management Basics</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                In-depth session on process approach, risk-based thinking, corrective actions, 
                and continual improvement as required by ISO standards.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-accent-700">
                <FaClock aria-hidden="true" /> <span>3 Hours • Case Studies</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-brand-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaFileAlt size={26} aria-hidden="true" title="Documentation" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-brand-900 mb-3">Documentation &amp; Records Management</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                Special training covering policy, procedures, work instructions, 
                formats and records that every ISO-certified organisation must maintain.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-accent-700">
                <FaClock aria-hidden="true" /> <span>4 Hours • Real Examples</span>
              </div>
            </div>
          </div>
        </div>

        {/* Webinars Section */}
        <div className="mb-14 md:mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-center text-brand-900 mb-8 md:mb-10 flex items-center justify-center gap-3">
            <FaVideo className="text-accent-600" aria-hidden="true" />
            Popular Webinars
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
            {[
              {
                icon: <FaFileAlt className="text-brand-700" size={22} aria-hidden="true" title="Certification Guide" />,
                title: "How to Get ISO Certified: Step-by-Step",
                desc: "Complete guide to ISO certification with requirements, process flow and common mistakes to avoid."
              },
              {
                icon: <FaBalanceScale className="text-brand-700" size={22} aria-hidden="true" title="Standards Comparison" />,
                title: "ISO 9001 vs 14001 vs 45001 vs 27001",
                desc: "Clear comparison to help you choose the right ISO standard for your business."
              },
              {
                icon: <FaFileInvoice className="text-brand-700" size={22} aria-hidden="true" title="Latest Updates" />,
                title: "Latest ISO Standard Updates",
                desc: "Periodic webinar covering revisions, amendments and what they mean for certified organisations."
              },
              {
                icon: <FaCheckCircle className="text-brand-700" size={22} aria-hidden="true" title="Audit Preparation" />,
                title: "How to Prepare for Your ISO Audit",
                desc: "Practical tips on audit readiness, handling auditor questions and avoiding non-conformities."
              },
              {
                icon: <FaCertificate className="text-brand-700" size={22} aria-hidden="true" title="Beginner Session" />,
                title: "ISO Basics for Startups & MSMEs",
                desc: "Easy-to-understand session specially designed for new entrepreneurs and small businesses."
              }
            ].map((webinar, index) => (
              <div 
                key={index}
                className="bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 ring-1 ring-brand-100">
                  {webinar.icon}
                </div>
                <h4 className="font-bold text-lg md:text-xl text-brand-900 mb-3">
                  {webinar.title}
                </h4>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {webinar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Training Highlights */}
        <div className="bg-brand-900 rounded-2xl p-8 md:p-12 shadow-sm">
          <h4 className="text-xl md:text-2xl font-bold text-center text-white mb-8 md:mb-10 flex items-center justify-center gap-3">
            <FaCertificate className="text-accent-400" aria-hidden="true" />
            Why Join Our ISO Training?
          </h4>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-accent-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaVideo size={28} aria-hidden="true" title="Live Sessions" />
              </div>
              <strong className="block text-base md:text-lg text-white">Live Interactive</strong>
              <p className="text-sm text-slate-300 mt-1">Real-time doubt clearing sessions</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-accent-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaHandsHelping size={28} aria-hidden="true" title="Expert Guidance" />
              </div>
              <strong className="block text-base md:text-lg text-white">Expert Trainers</strong>
              <p className="text-sm text-slate-300 mt-1">Professionals with practical ISO experience</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-accent-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaCertificate size={28} aria-hidden="true" title="Certificate" />
              </div>
              <strong className="block text-base md:text-lg text-white">Certificate</strong>
              <p className="text-sm text-slate-300 mt-1">Participation certificate provided</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-accent-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaClock size={28} aria-hidden="true" title="Flexible Duration" />
              </div>
              <strong className="block text-base md:text-lg text-white">Flexible Timing</strong>
              <p className="text-sm text-slate-300 mt-1">2 to 4 hour sessions with recordings</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}