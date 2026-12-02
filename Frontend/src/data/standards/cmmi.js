// src/data/standards/cmmi.js
import {
  FaFileContract,
  FaChartLine,
  FaCogs,
  FaGlobe,
  FaUsers,
  FaSyncAlt,
} from "react-icons/fa";

const cmmi = {
  headline: "CMMI Certification (Appraisal) in India",
  fullName: "Capability Maturity Model Integration (CMMI V3.0)",
  tagline:
    "Prove the maturity of your delivery processes to global clients. Build repeatable, measurable ways of working and earn an official CMMI maturity level rating, with expert support from gap assessment to appraisal.",

  updateNote:
    "CMMI V3.0 (ISACA) is the current model. CMMI is appraised, not certified: an ISACA-certified Lead Appraiser rates your organisation, usually at a Maturity Level from 1 to 5, and a benchmark rating is valid for three years. ISACA has also introduced an AI Maturity (AIM) initiative in 2026. Our team will help you choose the right domain and target level.",

  quickFacts: [
    { label: "Model", value: "CMMI V3.0 (ISACA)" },
    { label: "Outcome", value: "Maturity or capability level rating" },
    { label: "Rating validity", value: "3 years (benchmark appraisal)" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "CMMI is a globally used model that helps organisations build and improve their processes for development, services, security, data and more. It describes good practices and shows how mature your ways of working are, from ad-hoc to fully optimised.",
    "You do not receive an ISO-style certificate. Instead, an ISACA-certified Lead Appraiser carries out a formal appraisal using the SCAMPI method and gives your organisational unit a maturity level (1 to 5) or capability level rating, which can be published. Many IT, software and government clients ask vendors for a specific CMMI level.",
  ],

  whoNeeds: [
    "IT & Software Services Companies",
    "Product Development Firms",
    "BPO & Managed Services",
    "Government & Defence Suppliers",
    "Engineering & Embedded Systems",
    "Fintech & Healthcare IT",
    "Data & AI Companies",
    "Startups Scaling to Enterprise Clients",
  ],

  benefits: [
    {
      icon: FaFileContract,
      title: "Client & RFP Eligibility",
      desc: "Many tenders and enterprise clients ask vendors for a specific CMMI maturity level.",
    },
    {
      icon: FaChartLine,
      title: "Predictable Delivery",
      desc: "Defined, measured processes make schedules, cost and quality easier to predict.",
    },
    {
      icon: FaCogs,
      title: "Fewer Defects & Rework",
      desc: "Standard practices and early checks reduce errors and costly rework.",
    },
    {
      icon: FaGlobe,
      title: "Global Credibility",
      desc: "A recognised, publishable rating builds trust with international buyers.",
    },
    {
      icon: FaUsers,
      title: "Disciplined Teams",
      desc: "Clear roles, practices and training help teams deliver consistently as you grow.",
    },
    {
      icon: FaSyncAlt,
      title: "Continual Improvement",
      desc: "Measurement and reviews keep your processes improving beyond the appraisal.",
    },
  ],

  clausesEyebrow: "Maturity Levels",
  clausesTitle: "The 5 CMMI maturity levels",
  clausesSubtitle:
    "Maturity levels show how well-defined and controlled your processes are. Most organisations aim for the level their clients ask for.",
  clauses: [
    { no: "1", title: "Initial", desc: "Work is done in an unpredictable, reactive way and depends on individual effort." },
    { no: "2", title: "Managed", desc: "Projects are planned, tracked and controlled, and basic practices are followed." },
    { no: "3", title: "Defined", desc: "Standard, organisation-wide processes are defined, tailored and consistently used." },
    { no: "4", title: "Quantitatively Managed", desc: "Performance is measured with data and managed using statistical understanding." },
    { no: "5", title: "Optimizing", desc: "The organisation continually improves processes using data and innovation." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select CMMI." },
    { title: "Expert Consultation", desc: "Our team helps choose the CMMI domain, target maturity level and the organisational unit to be appraised." },
    { title: "Gap Assessment", desc: "Your current practices are compared with the CMMI practice areas to find what needs to change." },
    { title: "Process Definition & Implementation", desc: "Policies, processes and templates are defined, teams are trained and projects start using them." },
    { title: "Readiness Review", desc: "A mock appraisal checks your evidence and interviews before the formal one." },
    { title: "Formal Appraisal & Rating", desc: "An ISACA-certified Lead Appraiser conducts the appraisal and your rating is awarded." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Scope: organisational unit, projects and headcount to be appraised",
    "Existing processes, templates and sample project records",
    "Target CMMI domain and maturity level, as required by your clients",
  ],

  faqs: [
    {
      q: "Is CMMI a certification?",
      a: "Strictly speaking, no. Organisations are appraised, not certified. An ISACA-certified Lead Appraiser rates your organisational unit at a maturity level (1 to 5) or gives a capability level result, and the rating can be published.",
    },
    {
      q: "Is CMMI mandatory?",
      a: "It is not a legal requirement. However, many IT, software and government clients ask vendors to hold a specific CMMI level, so it can be essential for winning certain projects.",
    },
    {
      q: "Which maturity level should we aim for?",
      a: "It depends on what your clients ask for and your current practices. Many organisations start with Level 3, but we will help you choose based on your goals.",
    },
    {
      q: "How long is a CMMI rating valid?",
      a: "A benchmark appraisal rating is valid for three years. A sustainment appraisal rating is valid for two years.",
    },
    {
      q: "How is CMMI different from ISO 9001?",
      a: "ISO 9001 certifies your quality management system against fixed requirements. CMMI is a maturity model for improving specific areas such as development or services, and it rates how mature your processes are.",
    },
    {
      q: "Does CMMI work with Agile and DevSecOps?",
      a: "Yes. Recent versions of CMMI are designed to work with modern ways of working such as Agile and DevSecOps.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default cmmi;