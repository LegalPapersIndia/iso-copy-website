// src/data/standards/iso50001.js
import {
  FaCoins,
  FaBolt,
  FaLeaf,
  FaChartLine,
  FaBalanceScale,
  FaFileContract,
} from "react-icons/fa";

const iso50001 = {
  headline: "ISO 50001 Certification in India",
  fullName: "Energy Management System (EnMS)",
  tagline:
    "Cut energy costs, improve efficiency and reduce your carbon footprint with a structured energy management system, backed by expert support from application to certificate.",

  updateNote:
    "ISO 50001:2018, with its 2024 climate action amendment, is the current edition. ISO reviewed it in 2024 and confirmed it without changes. Our team will make sure your application follows the right edition.",

  quickFacts: [
    { label: "Standard", value: "ISO 50001 – EnMS" },
    { label: "Current edition", value: "ISO 50001:2018" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 50001 is the international standard for Energy Management Systems. It gives organisations a clear framework to understand how they use energy, set targets and continually improve their energy performance, covering electricity, fuel, steam and other energy sources.",
    "At its heart are an energy review, an energy baseline and energy performance indicators, which turn energy use into measurable data you can act on. It can be used by any organisation, whatever its size or sector. Certification is awarded by an independent certification body after a successful audit.",
  ],

  whoNeeds: [
    "Energy-intensive Manufacturers",
    "Steel, Cement & Textile Units",
    "Power & Utilities",
    "Data Centres & IT Parks",
    "Hotels & Hospitals",
    "Malls & Commercial Buildings",
    "Pharma & Chemical Plants",
    "Cold Storage & Warehouses",
  ],

  benefits: [
    {
      icon: FaCoins,
      title: "Lower Energy Bills",
      desc: "Finding and fixing wasteful energy use directly reduces your running costs.",
    },
    {
      icon: FaBolt,
      title: "Better Energy Performance",
      desc: "Targets and indicators help you improve efficiency year after year.",
    },
    {
      icon: FaLeaf,
      title: "Lower Carbon Footprint",
      desc: "Using less energy means fewer emissions, supporting your sustainability goals.",
    },
    {
      icon: FaChartLine,
      title: "Data-Driven Decisions",
      desc: "Metering and monitoring give you facts to plan equipment, upgrades and investments.",
    },
    {
      icon: FaBalanceScale,
      title: "Compliance Readiness",
      desc: "Organised energy data makes energy audits and regulatory reporting easier.",
    },
    {
      icon: FaFileContract,
      title: "Buyer & Tender Credibility",
      desc: "Corporate buyers and green-focused tenders value suppliers with a certified energy system.",
    },
  ],

  clauses: [
    { no: "4", title: "Context of the Organisation", desc: "Understand your business, interested parties and the scope and boundaries of your EnMS." },
    { no: "5", title: "Leadership", desc: "Management commitment, energy policy, roles and the energy management team." },
    { no: "6", title: "Planning", desc: "Risks and opportunities, energy review, baseline, performance indicators, objectives and action plans." },
    { no: "7", title: "Support", desc: "Resources, competence, awareness, communication and documented information." },
    { no: "8", title: "Operation", desc: "Operational control, design and procurement of energy-using equipment, services and energy." },
    { no: "9", title: "Performance Evaluation", desc: "Monitoring and measurement, energy performance analysis, internal audit and management review." },
    { no: "10", title: "Improvement", desc: "Nonconformity, corrective action and continual improvement of energy performance." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select ISO 50001." },
    { title: "Expert Consultation", desc: "Our team reviews your sites, energy sources and major energy-using equipment." },
    { title: "Energy Review & Documentation", desc: "Significant energy uses, a baseline and indicators are set, and the policy, objectives and procedures are prepared." },
    { title: "Implementation & Internal Audit", desc: "Controls and monitoring are put into practice and checked through an internal audit and management review." },
    { title: "Certification Audit", desc: "An independent certification body audits your EnMS against ISO 50001." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 50001 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Incorporation certificate / Partnership deed (as applicable)",
    "Recent electricity, fuel and other energy bills or consumption details",
    "List of major energy-using equipment, sites and number of employees",
  ],

  faqs: [
    {
      q: "What is ISO 50001 certification?",
      a: "It is an internationally recognised certification showing that your organisation runs an Energy Management System that meets the requirements of ISO 50001. It is granted by an independent certification body after an audit.",
    },
    {
      q: "Is ISO 50001 mandatory in India?",
      a: "It is a voluntary standard and not a legal requirement for every business. It can help you manage energy use and prepare data for energy audits and reporting that may apply to you.",
    },
    {
      q: "How is ISO 50001 different from an energy audit?",
      a: "An energy audit is a point-in-time review of how energy is used. ISO 50001 is an ongoing management system that keeps monitoring, setting targets and improving, so savings continue over time.",
    },
    {
      q: "What are an energy baseline and energy performance indicators?",
      a: "The baseline is a reference of your energy use during a chosen period. Energy performance indicators are measures, such as energy per unit produced, that you compare with the baseline to see whether performance is improving.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 50001 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "Is there a newer version than ISO 50001:2018?",
      a: "ISO 50001:2018, with its 2024 climate action amendment, is the current edition, and ISO confirmed it in its 2024 review. Please check with the certification body for any future changes.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso50001;