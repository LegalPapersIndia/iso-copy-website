// src/data/standardsContent.js
//
// Har standard ke page ka content. Key = slug (isoServices.js wali).
// Naya standard add karna ho to:
//   1) src/data/standards/ me uski nayi file banao
//   2) neeche import karo
//   3) standardsContent object me ek line add karo

import {
  FaUserCheck,
  FaFileContract,
  FaChartLine,
  FaCogs,
  FaGlobe,
  FaSyncAlt,
} from "react-icons/fa";

import iso14001 from "./standards/iso14001";
import iso45001 from "./standards/iso45001";
import iso22000 from "./standards/iso22000";
import iso27001 from "./standards/iso27001";
import iso13485 from "./standards/iso13485";
import iso50001 from "./standards/iso50001";
import iso21001 from "./standards/iso21001";
import gmp from "./standards/gmp";
import haccp from "./standards/haccp";
import ghp from "./standards/ghp";
import halal from "./standards/halal";
import ce from "./standards/ce";
import cmmi from "./standards/cmmi";
import usfda from "./standards/usfda";

export const standardsContent = {
  "iso-9001": {
    badge: "Most Popular",
    headline: "ISO 9001 Certification in India",
    fullName: "Quality Management System (QMS)",
    tagline:
      "Build a quality system that wins customer trust, qualifies you for tenders and makes your business run smoother — with expert support from application to certificate.",

    // Optional: banner jo hero ke neeche dikhta hai. Nahi chahiye to hata do.
    updateNote:
      "ISO 9001:2026 is the latest edition and replaces ISO 9001:2015. Existing ISO 9001:2015 certificates stay valid during the transition period (typically three years). Our team will guide you on the right version for your application.",

    // Hero ke card me "at a glance"
    quickFacts: [
      { label: "Standard", value: "ISO 9001 – QMS" },
      { label: "Best for", value: "All industries & sizes" },
      {
        label: "Certificate validity",
        value: "3 years + annual surveillance audits",
      },
      { label: "Process", value: "100% online support" },
    ],

    about: [
      "ISO 9001 is the world's most widely used standard for Quality Management Systems. It sets out the requirements for a system that helps an organisation consistently deliver products and services that meet customer and regulatory expectations.",
      "It is built on the process approach, the Plan-Do-Check-Act cycle and risk-based thinking. It is not tied to any industry, so a small trading firm and a large manufacturer can both use it. Certification is awarded by an independent certification body after a successful audit.",
    ],

    whoNeeds: [
      "Manufacturers",
      "Traders & Distributors",
      "Service Providers",
      "IT & Software Companies",
      "Construction & Contractors",
      "Exporters & Importers",
      "Healthcare & Education",
      "Startups & MSMEs",
    ],

    benefits: [
      {
        icon: FaUserCheck,
        title: "Customer Confidence",
        desc: "An independent certificate shows buyers that your quality is systematic, not accidental.",
      },
      {
        icon: FaFileContract,
        title: "Tender Eligibility",
        desc: "Many government and corporate tenders ask for or prefer ISO 9001 certified suppliers.",
      },
      {
        icon: FaCogs,
        title: "Efficient Processes",
        desc: "Clear procedures and responsibilities reduce rework, errors and wasted effort.",
      },
      {
        icon: FaChartLine,
        title: "Better Decisions",
        desc: "Objectives, monitoring and reviews give you facts to run the business with.",
      },
      {
        icon: FaGlobe,
        title: "Wider Market Access",
        desc: "Recognised worldwide, it helps you enter new markets and join larger supply chains.",
      },
      {
        icon: FaSyncAlt,
        title: "Continual Improvement",
        desc: "Regular audits and reviews keep your business improving year after year.",
      },
    ],

    // Standard ke main clauses
    clauses: [
      {
        no: "4",
        title: "Context of the Organisation",
        desc: "Understand your business, interested parties and the scope of your QMS.",
      },
      {
        no: "5",
        title: "Leadership",
        desc: "Top-management commitment, quality policy, roles and responsibilities.",
      },
      {
        no: "6",
        title: "Planning",
        desc: "Risks and opportunities, quality objectives and planning of changes.",
      },
      {
        no: "7",
        title: "Support",
        desc: "Resources, competence, awareness, communication and documented information.",
      },
      {
        no: "8",
        title: "Operation",
        desc: "Control of products and services, design, suppliers and delivery.",
      },
      {
        no: "9",
        title: "Performance Evaluation",
        desc: "Monitoring, customer satisfaction, internal audit and management review.",
      },
      {
        no: "10",
        title: "Improvement",
        desc: "Nonconformity, corrective action and continual improvement.",
      },
    ],

    process: [
      {
        title: "Submit Application",
        desc: "Fill the short online form with your business details and select ISO 9001.",
      },
      {
        title: "Expert Consultation",
        desc: "Our team understands your business and reviews where your processes stand.",
      },
      {
        title: "Documentation",
        desc: "Quality policy, procedures and records are prepared to fit your operations.",
      },
      {
        title: "Implementation & Internal Audit",
        desc: "The system is put into practice and checked internally before the audit.",
      },
      {
        title: "Certification Audit",
        desc: "An independent certification body audits your system against ISO 9001.",
      },
      {
        title: "Certificate Issued",
        desc: "On a successful audit you receive your ISO 9001 certificate, followed by annual surveillance audits.",
      },
    ],

    documents: [
      "PAN card of the business / owner",
      "Aadhaar or ID of the authorised person",
      "Business registration proof (GST / Udyam / Shop Act)",
      "Business address proof",
      "Incorporation certificate / Partnership deed (as applicable)",
      "Scope of products or services to be certified",
      "Basic details: number of employees, sites and processes",
    ],

    faqs: [
      {
        q: "What is ISO 9001 certification?",
        a: "It is an internationally recognised certification that confirms your organisation runs a Quality Management System meeting the requirements of ISO 9001. It is granted by an independent certification body after an audit.",
      },
      {
        q: "Is ISO 9001 mandatory in India?",
        a: "It is not a legal requirement for every business, but many tenders, corporate buyers and export customers ask for it, which makes it very valuable in practice.",
      },
      {
        q: "How long is the certificate valid?",
        a: "An ISO 9001 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
      },
      {
        q: "Which businesses can get ISO 9001?",
        a: "Any organisation, whatever its size or sector: manufacturers, traders, service providers, contractors, IT companies, institutes and more.",
      },
      {
        q: "What is new in ISO 9001:2026?",
        a: "The revision keeps the core of ISO 9001:2015 (process approach and risk-based thinking) and mainly brings clarifications and alignment with the harmonised structure of other ISO standards. It also adds expectations around quality culture and ethical behaviour. Existing certificates remain valid during the transition period. Please confirm timelines with the certification body.",
      },
      {
        q: "What do I need to apply?",
        a: "Just submit the online form with your business details. Our experts will then tell you exactly which documents are needed and guide you through each step.",
      },
    ],
  },

  // ISO 9001 ke BAHAR, usi level par
  "iso-14001": iso14001,
  "iso-45001": iso45001,
  "iso-22000": iso22000,
  "iso-27001": iso27001,
  "iso-13485": iso13485,
  "iso-50001": iso50001,
  "iso-21001": iso21001,
  gmp: gmp,
  haccp: haccp,
  ghp: ghp,
  halal: halal,
  ce: ce,
  cmmi: cmmi,
  "us-fda": usfda,
};

export const hasStandardPage = (slug) => Boolean(standardsContent[slug]);

// Jis standard ka page ban chuka hai uska link /standards/<slug>,
// baaki sab abhi seedha application form par jayenge.
export const getStandardPath = (slug) =>
  hasStandardPage(slug) ? `/standards/${slug}` : `/apply?service=${slug}`;
