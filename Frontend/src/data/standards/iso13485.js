// src/data/standards/iso13485.js
import {
  FaBalanceScale,
  FaHeartbeat,
  FaGlobe,
  FaExclamationTriangle,
  FaFileContract,
  FaClipboardCheck,
} from "react-icons/fa";

const iso13485 = {
  headline: "ISO 13485 Certification in India",
  fullName: "Medical Devices Quality Management System (QMS)",
  tagline:
    "Show regulators, hospitals and global buyers that your medical devices are designed, made and serviced under a controlled, risk-based quality system, with expert support from application to certificate.",

  updateNote:
    "ISO 13485:2016 is the current edition. ISO reviewed it in 2025 and confirmed it without changes, and no revision is currently scheduled. It is also the base of regulations such as the US FDA's QMSR, effective February 2026.",

  quickFacts: [
    { label: "Standard", value: "ISO 13485 – Medical Devices QMS" },
    { label: "Current edition", value: "ISO 13485:2016" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 13485 is the international standard for quality management systems in the medical device industry. It sets out requirements for organisations that design, produce, install, service or supply medical devices and related services, so that devices consistently meet customer and regulatory requirements.",
    "Unlike general quality standards, it puts strong emphasis on regulatory compliance, risk management, documentation, traceability and process validation. Certification is awarded by an independent certification body after a successful audit.",
  ],

  whoNeeds: [
    "Medical Device Manufacturers",
    "Contract Manufacturers & OEMs",
    "Component & Material Suppliers",
    "Diagnostic (IVD) Makers",
    "Sterilisation Service Providers",
    "Medical Packaging Makers",
    "Importers & Distributors",
    "Installation & Servicing Firms",
  ],

  benefits: [
    {
      icon: FaBalanceScale,
      title: "Regulatory Alignment",
      desc: "A strong base for meeting medical device regulations in India and in markets like the US and EU.",
    },
    {
      icon: FaHeartbeat,
      title: "Patient Safety & Quality",
      desc: "Controlled processes and risk management help ensure devices are safe and perform as intended.",
    },
    {
      icon: FaGlobe,
      title: "Global Market Access",
      desc: "Widely recognised worldwide, it supports exports and partnerships with international buyers.",
    },
    {
      icon: FaExclamationTriangle,
      title: "Built-in Risk Management",
      desc: "Risk is managed across the whole product life cycle, from design to post-market feedback.",
    },
    {
      icon: FaFileContract,
      title: "Buyer & Tender Confidence",
      desc: "Hospitals, OEMs and tenders often prefer or require ISO 13485 certified suppliers.",
    },
    {
      icon: FaClipboardCheck,
      title: "Traceability & Complaint Handling",
      desc: "Clear records, traceability and feedback processes make audits and recalls easier to manage.",
    },
  ],

  clauses: [
    { no: "4", title: "Quality Management System", desc: "General requirements, documentation, quality manual and control of documents and records." },
    { no: "5", title: "Management Responsibility", desc: "Management commitment, customer focus, quality policy, planning and management review." },
    { no: "6", title: "Resource Management", desc: "Human resources, infrastructure, work environment and contamination control." },
    { no: "7", title: "Product Realisation", desc: "Planning, risk management, design and development, purchasing, production, validation and traceability." },
    { no: "8", title: "Measurement, Analysis & Improvement", desc: "Feedback, complaint handling, internal audit, control of nonconforming product, CAPA." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select ISO 13485." },
    { title: "Expert Consultation", desc: "Our team reviews your devices, classification and processes to understand your regulatory needs." },
    { title: "Documentation", desc: "Quality manual, procedures, risk management and design and production records are prepared." },
    { title: "Implementation & Internal Audit", desc: "The system is put into practice and checked through internal audit and management review." },
    { title: "Certification Audit", desc: "An independent certification body audits your QMS against ISO 13485 in two stages." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 13485 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Manufacturing licence or registration for devices, if applicable",
    "List of medical devices, their classes and intended use",
    "Scope of activities, premises details and number of employees",
  ],

  faqs: [
    {
      q: "What is ISO 13485 certification?",
      a: "It is an internationally recognised certification showing that your organisation runs a Quality Management System for medical devices that meets the requirements of ISO 13485. It is granted by an independent certification body after an audit.",
    },
    {
      q: "How is ISO 13485 different from ISO 9001?",
      a: "ISO 9001 is a general quality standard focused on customer satisfaction and improvement. ISO 13485 is made for medical devices and focuses more on regulatory compliance, risk management, documentation, traceability and process validation.",
    },
    {
      q: "Is ISO 13485 mandatory in India?",
      a: "India's Medical Devices Rules require manufacturers to follow a quality management system, and ISO 13485 is widely used as the basis for it. The certificate does not replace any regulatory licence or approval, so please check what applies to your device class.",
    },
    {
      q: "Will ISO 13485 help me export to the US or Europe?",
      a: "It is a strong foundation. The US FDA's QMSR is built on ISO 13485:2016, and EU regulations also rely on it. Each market still has its own additional requirements.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 13485 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "Is a new version of ISO 13485 coming?",
      a: "ISO 13485:2016 was reviewed in 2025 and confirmed, and no revision is currently scheduled. Please check with the certification body for any future changes.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso13485;