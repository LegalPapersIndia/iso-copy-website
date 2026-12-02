// src/data/standards/gmp.js
import {
  FaShieldAlt,
  FaBalanceScale,
  FaRecycle,
  FaGlobe,
  FaFileContract,
  FaClipboardCheck,
} from "react-icons/fa";

const gmp = {
  headline: "GMP Certification in India",
  fullName: "Good Manufacturing Practice",
  tagline:
    "Make sure your products are consistently produced and controlled to quality standards. Get your facility, people and documents audit-ready with expert support from gap analysis to certification.",

  updateNote:
    "Revised Schedule M (2023) now sets the mandatory GMP standard for pharmaceutical manufacturers in India, aligned with WHO norms. The compliance deadline for MSME units was 31 December 2025, and CDSCO and state drug authorities are carrying out risk-based inspections. Rules differ for food, cosmetics and other sectors, and regulatory certificates such as WHO-GMP are issued by the authorities. Our team will guide you on what applies to your product.",

  quickFacts: [
    { label: "Type", value: "Good Manufacturing Practice" },
    { label: "Applies to", value: "Pharma, food, cosmetics & more" },
    { label: "Certificate issued by", value: "Regulator or certification body" },
    { label: "Our support", value: "100% online guidance" },
  ],

  about: [
    "Good Manufacturing Practice (GMP) is a set of quality rules that makes sure products are consistently made and controlled according to quality standards suited to their intended use. It covers the whole operation: people, premises, equipment, materials, processes and records.",
    "GMP is a legal requirement in regulated sectors. In India, pharmaceutical manufacturers must follow Schedule M of the Drugs and Cosmetics Rules, and food businesses must follow good manufacturing and hygiene practices under FSSAI rules. Requirements differ by sector, so the right GMP depends on what you make.",
  ],

  whoNeeds: [
    "Pharmaceutical Manufacturers",
    "Contract (Loan Licence) Manufacturers",
    "Cosmetic Makers",
    "Food & Nutraceutical Units",
    "Herbal & Ayurvedic Manufacturers",
    "Medical Device Makers",
    "Packaging Material Makers",
    "API & Excipient Suppliers",
  ],

  benefits: [
    {
      icon: FaShieldAlt,
      title: "Consistent Product Quality",
      desc: "Controlled processes mean every batch is made the same way, to the same standard.",
    },
    {
      icon: FaBalanceScale,
      title: "Regulatory Compliance",
      desc: "Stay aligned with the GMP rules that apply to your sector and avoid inspection trouble.",
    },
    {
      icon: FaRecycle,
      title: "Fewer Rejections & Recalls",
      desc: "Better control and records reduce batch failures, rework and costly recalls.",
    },
    {
      icon: FaGlobe,
      title: "Export & Buyer Confidence",
      desc: "Many export markets and large buyers expect GMP compliance from their suppliers.",
    },
    {
      icon: FaFileContract,
      title: "Contract Manufacturing Eligibility",
      desc: "Brand owners and tenders prefer manufacturing partners with proven GMP systems.",
    },
    {
      icon: FaClipboardCheck,
      title: "Disciplined Documentation",
      desc: "Clear SOPs and records make audits smoother and traceability easier.",
    },
  ],

  clausesEyebrow: "Key Areas",
  clausesTitle: "What does GMP cover?",
  clausesSubtitle:
    "GMP applies across the whole manufacturing operation, from people and premises to production, testing and records.",
  clauses: [
    { no: "1", title: "Quality Management", desc: "A quality system with clear responsibility, policy and continual improvement." },
    { no: "2", title: "Personnel & Training", desc: "Qualified staff, defined roles, hygiene and regular GMP training." },
    { no: "3", title: "Premises & Equipment", desc: "Suitable layout, cleanliness, utilities and well-maintained, calibrated equipment." },
    { no: "4", title: "Documentation & Records", desc: "SOPs, batch records and controlled documents that prove what was done." },
    { no: "5", title: "Materials Control", desc: "Approved suppliers, receipt, storage, sampling and testing of materials." },
    { no: "6", title: "Production Controls", desc: "Defined processes, in-process checks and prevention of mix-ups and contamination." },
    { no: "7", title: "Quality Control", desc: "Testing of materials and finished products, specifications and stability checks." },
    { no: "8", title: "Validation & Qualification", desc: "Proof that equipment, processes and cleaning methods work as intended." },
    { no: "9", title: "Complaints & Recalls", desc: "Handling of complaints, deviations, corrective actions and product recall." },
    { no: "10", title: "Self-Inspection & Audits", desc: "Regular internal audits to find gaps and improve before the official audit." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select GMP." },
    { title: "Expert Consultation & Gap Analysis", desc: "Our team reviews your facility, products and processes against the GMP rules that apply to you." },
    { title: "Documentation & SOPs", desc: "Quality manual, SOPs, batch records and formats are prepared for your operations." },
    { title: "Training & Improvements", desc: "Staff are trained and the gaps found in your facility and processes are closed." },
    { title: "Mock Audit", desc: "An internal mock audit checks that you are ready before the real one." },
    { title: "Audit & Certificate", desc: "A certification body or the regulatory authority audits your facility, and the certificate is issued on successful compliance." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Manufacturing licence or product permissions, if applicable",
    "Site layout, list of products and process flow",
    "List of key equipment, staff organisation and existing SOPs or records, if any",
  ],

  faqs: [
    {
      q: "What is GMP certification?",
      a: "It shows that a facility follows Good Manufacturing Practice, meaning products are consistently made and controlled to quality standards. Who issues the certificate depends on your sector, either a regulatory authority or a certification body.",
    },
    {
      q: "Is GMP mandatory in India?",
      a: "For pharmaceutical manufacturers, yes. Revised Schedule M under the Drugs and Cosmetics Rules is mandatory. Food businesses must follow good manufacturing and hygiene practices under FSSAI rules, and other sectors have their own requirements.",
    },
    {
      q: "What is WHO-GMP, and who issues it?",
      a: "WHO-GMP is based on the World Health Organization's GMP guidelines and is often needed for exports of medicines. The certificate is issued by the drug regulatory authority after inspection, not by a private consultant. We help you prepare so that you are inspection-ready.",
    },
    {
      q: "Do you issue the GMP certificate?",
      a: "No. We are a private consultancy. We support you with gap analysis, documentation, training and mock audits. The certificate comes from the regulatory authority or an independent certification body, depending on what you need.",
    },
    {
      q: "What is revised Schedule M?",
      a: "It is the updated GMP requirement for pharmaceutical manufacturing in India, revised in 2023 to align with WHO norms. The deadline for smaller units was 31 December 2025. Please check the latest position with CDSCO or your state drug authority.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default gmp;