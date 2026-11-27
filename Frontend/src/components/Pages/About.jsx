// src/components/Pages/About.jsx
import { FaUsers, FaCertificate, FaBuilding, FaChalkboardTeacher, FaPhoneAlt, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { Link } from "react-router-dom";

export default function ISOAboutUsPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-900 tracking-tight mb-4">
            About EASQUES
          </h1>
          <span className="mx-auto mb-5 block h-1 w-16 rounded-full bg-accent-500"></span>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
            Your trusted private consultancy partner for ISO Certification, Compliance, 
            Business Registrations, Company Incorporation & Professional Training.
          </p>
        </div>

        {/* Introduction Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-12 mb-12 md:mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-900 mb-5">
              Simplifying ISO Certification & Business Compliance Across India
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-6">
              EASQUES is a professional private consultancy firm specializing in 
              <strong> ISO Certification Support Services</strong>, along with 
              company incorporation, various business registrations, and practical training programs.
            </p>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              We help startups, small businesses, and established enterprises understand and 
              get ready for ISO standards with ease. From choosing the right standard and preparing 
              documentation to audit support and renewals — our expert team provides complete 
              end-to-end guidance.
            </p>
          </div>
        </div>

        {/* Our Services Grid */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-brand-900 mb-8 md:mb-10">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            
            {/* ISO Services */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-brand-50 text-brand-700 rounded-xl ring-1 ring-brand-100 mb-5 mx-auto">
                <FaUsers size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-brand-900 mb-3">ISO Certification</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Support for ISO 9001, 14001, 45001, 22000, 27001, 13485, 50001 and 21001 — 
                standard selection, documentation, audit support, and renewals.
              </p>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-brand-50 text-brand-700 rounded-xl ring-1 ring-brand-100 mb-5 mx-auto">
                <FaCertificate size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-brand-900 mb-3">Other Registrations</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Assistance with GST, FSSAI, IEC and other business registrations 
                to strengthen your business credibility.
              </p>
            </div>

            {/* Company Incorporation */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-brand-50 text-brand-700 rounded-xl ring-1 ring-brand-100 mb-5 mx-auto">
                <FaBuilding size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-brand-900 mb-3">Company Incorporation</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Hassle-free registration of Private Limited Company, LLP, One Person Company (OPC), 
                and other business structures with full documentation support.
              </p>
            </div>

            {/* Training Programs */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-brand-50 text-brand-700 rounded-xl ring-1 ring-brand-100 mb-5 mx-auto">
                <FaChalkboardTeacher size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-brand-900 mb-3">Training & Webinars</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                ISO awareness, internal audit training, documentation workshops, 
                and business skill development programs through live webinars and offline classes.
              </p>
            </div>

          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-brand-900 text-white rounded-2xl p-8 md:p-12 mb-12 md:mb-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Businesses Choose EASQUES</h2>
              <ul className="space-y-5 text-base md:text-lg">
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-accent-400" aria-hidden="true" />
                  <div>
                    <strong>Expert Team:</strong> Experienced professionals who stay updated with the latest ISO standards and requirements.
                  </div>
                </li>
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-accent-400" aria-hidden="true" />
                  <div>
                    <strong>End-to-End Support:</strong> From standard selection and documentation to audit support and renewals.
                  </div>
                </li>
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-accent-400" aria-hidden="true" />
                  <div>
                    <strong>Flexible Training:</strong> Learn ISO and business skills through convenient online webinars or offline sessions.
                  </div>
                </li>
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-accent-400" aria-hidden="true" />
                  <div>
                    <strong>Pan-India Service:</strong> Supporting businesses across every state in India.
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-6 md:p-8 text-center">
              <p className="italic text-lg md:text-xl leading-relaxed text-slate-100">
                "We simplify ISO certification so you can focus on growing your business with confidence and peace of mind."
              </p>
              <p className="mt-5 text-accent-300 font-medium">— Team EASQUES</p>
            </div>
          </div>
        </div>

        {/* Contact Teaser */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 mb-5">Ready to Get Started?</h2>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center max-w-xl mx-auto mb-8">
            <div className="flex items-center gap-3 text-slate-700">
              <FaPhoneAlt className="text-accent-600" />
              <span className="font-medium">+91 9211037448</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <FaEnvelope className="text-accent-600" />
              <span className="font-medium break-all">info@isoindia-certification.org</span>
            </div>
          </div>
          
          <Link 
            to="/contact"
            className="inline-block bg-accent-500 hover:bg-accent-400 text-brand-950 font-semibold px-8 py-3.5 rounded-lg shadow-sm shadow-accent-500/30 transition-all duration-200 hover:-translate-y-0.5 text-base md:text-lg"
          >
            Visit Our Contact Page
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="text-center text-sm text-slate-500 max-w-2xl mx-auto">
          <p>
            EASQUES is a <strong>private consultancy firm</strong> providing professional assistance 
            for ISO certification, compliance, registrations, company incorporation, and training programs. 
            We are not affiliated with ISO, the Government of India or any certification body. All services are consultancy-based.
          </p>
        </div>

      </div>
    </div>
  );
}