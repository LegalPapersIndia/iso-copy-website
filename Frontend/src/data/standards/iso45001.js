// src/data/standards/iso45001.js
import {
  FaHardHat,
  FaBalanceScale,
  FaCoins,
  FaHeart,
  FaFileContract,
  FaExclamationTriangle,
} from "react-icons/fa";

const iso45001 = {
  badge: "High Demand",
  headline: "ISO 45001 Certification in India",
  fullName: "Occupational Health & Safety Management System (OH&S)",
  tagline:
    "Protect your workers, prevent accidents and meet safety expectations of buyers and regulators with a certified OH&S management system, backed by expert support from application to certificate.",

  updateNote:
    "ISO 45001:2018 is the current certifiable edition. A revised edition is in development and is expected to be published in 2027. Once it is published, certified organisations are expected to get a transition period (likely three years). Our team will keep you informed and guide you on the right version.",

  quickFacts: [
    { label: "Standard", value: "ISO 45001 – OH&S" },
    { label: "Current edition", value: "ISO 45001:2018" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 45001 is the international standard for Occupational Health and Safety management systems. It gives organisations a clear framework to identify hazards, control risks, prevent work-related injury and ill health, and provide a safe and healthy workplace.",
    "It replaced OHSAS 18001 as the global benchmark for workplace safety. A key feature is worker consultation and participation, so safety is not only a management job but involves the people doing the work. Certification is awarded by an independent certification body after a successful audit.",
  ],

  whoNeeds: [
    "Manufacturing & Factories",
    "Construction & Contractors",
    "Oil, Gas & Energy",
    "Mining & Quarrying",
    "Warehouses & Logistics",
    "Chemical & Pharma Units",
    "Hospitals & Laboratories",
    "Manpower & Security Agencies",
  ],

  benefits: [
    {
      icon: FaHardHat,
      title: "Safer Workplace",
      desc: "Systematic hazard identification and controls reduce accidents, injuries and near misses.",
    },
    {
      icon: FaBalanceScale,
      title: "Legal Compliance",
      desc: "Stay on top of the safety laws and licences that apply to your sites and workforce.",
    },
    {
      icon: FaCoins,
      title: "Lower Incident Costs",
      desc: "Fewer accidents mean less downtime, compensation, insurance claims and lost productivity.",
    },
    {
      icon: FaHeart,
      title: "Worker Morale & Retention",
      desc: "A visible commitment to safety builds trust and helps you attract and keep skilled people.",
    },
    {
      icon: FaFileContract,
      title: "Tender & Contractor Eligibility",
      desc: "Large companies and tenders often require ISO 45001 from contractors and suppliers.",
    },
    {
      icon: FaExclamationTriangle,
      title: "Better Risk Control",
      desc: "Be prepared for emergencies and manage risks before they become serious incidents.",
    },
  ],

  clauses: [
    { no: "4", title: "Context of the Organisation", desc: "Understand the needs of workers and other interested parties and define the scope of your OH&S system." },
    { no: "5", title: "Leadership & Worker Participation", desc: "Management commitment, OH&S policy, roles, and consultation and participation of workers." },
    { no: "6", title: "Planning", desc: "Hazard identification, risk assessment, legal requirements and OH&S objectives." },
    { no: "7", title: "Support", desc: "Resources, competence, awareness, communication and documented information." },
    { no: "8", title: "Operation", desc: "Eliminating hazards, managing change, contractors and procurement, and emergency preparedness." },
    { no: "9", title: "Performance Evaluation", desc: "Monitoring, compliance evaluation, internal audit and management review." },
    { no: "10", title: "Improvement", desc: "Incident investigation, nonconformity, corrective action and continual improvement." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select ISO 45001." },
    { title: "Expert Consultation", desc: "Our team reviews your sites, activities and workforce to understand your safety needs." },
    { title: "Hazard & Risk Review", desc: "Hazards are identified and risks assessed, with controls planned for your operations." },
    { title: "Documentation & Implementation", desc: "OH&S policy, procedures and records are prepared and put into practice, followed by an internal audit." },
    { title: "Certification Audit", desc: "An independent certification body audits your system against ISO 45001." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 45001 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Incorporation certificate / Partnership deed (as applicable)",
    "Factory licence or other safety-related licences, if applicable",
    "Scope of activities, sites and number of workers (including contract workers)",
  ],

  faqs: [
    {
      q: "What is ISO 45001 certification?",
      a: "It is an internationally recognised certification showing that your organisation runs an Occupational Health and Safety management system that meets the requirements of ISO 45001. It is granted by an independent certification body after an audit.",
    },
    {
      q: "Is ISO 45001 mandatory in India?",
      a: "It is not a legal requirement for every business, but many large buyers, tenders and principal employers ask contractors and suppliers for it. It also helps you organise and manage the safety laws that already apply to you.",
    },
    {
      q: "Does ISO 45001 replace safety laws and licences?",
      a: "No. It does not replace any legal requirement. It helps you identify, track and meet your legal obligations in an organised way.",
    },
    {
      q: "What happened to OHSAS 18001?",
      a: "OHSAS 18001 has been replaced by ISO 45001, which is now the international standard for occupational health and safety management systems.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 45001 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "Is a new version of ISO 45001 coming?",
      a: "Yes. A revision is under way, and it is expected to be published in 2027. Proposed changes include more focus on worker well-being, occupational health and return to work after injury. ISO 45001:2018 remains the certifiable edition until then. Please confirm transition details with the certification body once the new edition is released.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso45001;