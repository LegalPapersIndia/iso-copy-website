// src/data/standards/iso14001.js
import {
  FaBalanceScale,
  FaRecycle,
  FaLeaf,
  FaFileContract,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

const iso14001 = {
  headline: "ISO 14001 Certification in India",
  fullName: "Environmental Management System (EMS)",
  tagline:
    "Show customers and regulators that you manage your environmental impact responsibly. Stay compliant, cut waste and strengthen your green credentials with expert support from application to certificate.",

  updateNote:
    "ISO 14001:2026 (published 15 April 2026) is the latest edition and replaces ISO 14001:2015, including the 2024 climate change amendment. Existing ISO 14001:2015 certificates remain valid during the three-year transition period (until April 2029 at the latest). Our team will guide you on the right version for your application.",

  quickFacts: [
    { label: "Standard", value: "ISO 14001 – EMS" },
    { label: "Best for", value: "All industries & sizes" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 14001 is the world's most widely used standard for Environmental Management Systems. It gives organisations a structured framework to identify their environmental impacts, meet legal requirements and improve their environmental performance over time.",
    "It works for any organisation, whether you run a factory, a hotel, a construction site or an office. Certification is awarded by an independent certification body after a successful audit, and it shows that environmental care is built into how your business operates.",
  ],

  whoNeeds: [
    "Manufacturers & Factories",
    "Chemical & Pharma Units",
    "Textile & Dyeing Units",
    "Food Processing",
    "Construction & Real Estate",
    "Hotels & Hospitals",
    "Exporters to Global Buyers",
    "Waste & Recycling Firms",
  ],

  benefits: [
    {
      icon: FaBalanceScale,
      title: "Legal Compliance",
      desc: "Track environmental laws and consents that apply to you and avoid penalties and shutdown risks.",
    },
    {
      icon: FaRecycle,
      title: "Lower Operating Costs",
      desc: "Reduce waste, energy and water use, which directly cuts your running costs.",
    },
    {
      icon: FaLeaf,
      title: "Green Brand Image",
      desc: "Prove your environmental commitment to customers, investors and the community.",
    },
    {
      icon: FaFileContract,
      title: "Tender & Export Eligibility",
      desc: "Many corporate buyers, government tenders and overseas customers prefer ISO 14001 certified suppliers.",
    },
    {
      icon: FaShieldAlt,
      title: "Reduced Environmental Risk",
      desc: "Be ready for emergencies like spills and leaks, and lower the chance of costly incidents.",
    },
    {
      icon: FaUsers,
      title: "Stakeholder Trust",
      desc: "Clear environmental objectives and reporting build confidence with employees and partners.",
    },
  ],

  clauses: [
    { no: "4", title: "Context of the Organisation", desc: "Understand environmental conditions such as climate change, biodiversity and resource availability, and the needs of interested parties." },
    { no: "5", title: "Leadership", desc: "Top-management commitment, environmental policy, roles and responsibilities." },
    { no: "6", title: "Planning", desc: "Environmental aspects, compliance obligations, risks and opportunities, objectives and planning of changes." },
    { no: "7", title: "Support", desc: "Resources, competence, awareness, communication and documented information." },
    { no: "8", title: "Operation", desc: "Operational controls, life cycle thinking, emergency preparedness and response." },
    { no: "9", title: "Performance Evaluation", desc: "Monitoring, compliance evaluation, internal audit and management review." },
    { no: "10", title: "Improvement", desc: "Nonconformity, corrective action and continual improvement." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select ISO 14001." },
    { title: "Expert Consultation", desc: "Our team reviews your operations and identifies your key environmental aspects and impacts." },
    { title: "Documentation", desc: "Environmental policy, aspects register, legal register and procedures are prepared for your business." },
    { title: "Implementation & Internal Audit", desc: "The system is put into practice and checked internally before the certification audit." },
    { title: "Certification Audit", desc: "An independent certification body audits your system against ISO 14001." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 14001 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Incorporation certificate / Partnership deed (as applicable)",
    "Pollution control consents, if applicable (CTE / CTO)",
    "Scope of activities and basic details: sites, employees, processes",
  ],

  faqs: [
    {
      q: "What is ISO 14001 certification?",
      a: "It is an internationally recognised certification showing that your organisation runs an Environmental Management System that meets the requirements of ISO 14001. It is granted by an independent certification body after an audit.",
    },
    {
      q: "Is ISO 14001 mandatory in India?",
      a: "It is not a legal requirement for every business, but many buyers, tenders and export customers ask for it. It also helps you manage the environmental laws that do apply to you.",
    },
    {
      q: "Does ISO 14001 replace environmental laws or consents?",
      a: "No. It does not replace any legal requirement. It helps you identify, track and meet your legal obligations in an organised way.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 14001 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "What is new in ISO 14001:2026?",
      a: "The 2026 edition aligns with the harmonised structure used by other ISO standards and builds in the climate change amendment. It asks organisations to consider a broader set of environmental conditions such as biodiversity, pollution and resource availability, adds a clause on planning of changes, and strengthens life cycle and supply chain thinking. Please confirm transition timelines with the certification body.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso14001;