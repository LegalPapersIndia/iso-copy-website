// src/data/standards/iso22000.js
import {
  FaShieldAlt,
  FaUserCheck,
  FaBalanceScale,
  FaGlobe,
  FaRecycle,
  FaClipboardCheck,
} from "react-icons/fa";

const iso22000 = {
  headline: "ISO 22000 Certification in India",
  fullName: "Food Safety Management System (FSMS)",
  tagline:
    "Prove that the food you make, handle or serve is safe at every step. Control hazards, build buyer confidence and open doors to bigger markets with expert support from application to certificate.",

  updateNote:
    "ISO 22000:2018 (with its 2024 climate action amendment) is the current certifiable edition. A revision is in progress and is still at draft stage, so the new edition is not published yet. Existing certificates stay valid, and a transition period is expected once it is released. Our team will keep you informed.",

  quickFacts: [
    { label: "Standard", value: "ISO 22000 – FSMS" },
    { label: "Current edition", value: "ISO 22000:2018" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 22000 is the international standard for Food Safety Management Systems. It applies to any organisation in the food chain, from farms and manufacturers to packaging, storage, transport, catering and retail, and helps ensure that food is safe to eat.",
    "It combines interactive communication, a system approach, prerequisite programmes and HACCP principles in one framework. Certification is awarded by an independent certification body after a successful audit.",
  ],

  whoNeeds: [
    "Food Manufacturers & Processors",
    "Restaurants, Caterers & Cloud Kitchens",
    "Dairy & Beverage Units",
    "Bakery & Confectionery",
    "Food Packaging Makers",
    "Cold Storage & Logistics",
    "Agro & Spice Exporters",
    "Hotels & Canteens",
  ],

  benefits: [
    {
      icon: FaShieldAlt,
      title: "Safer Food",
      desc: "Systematic hazard control lowers the risk of contamination and food safety incidents.",
    },
    {
      icon: FaUserCheck,
      title: "Buyer & Retailer Trust",
      desc: "Large buyers, hotel chains and retailers prefer suppliers with a certified food safety system.",
    },
    {
      icon: FaBalanceScale,
      title: "Regulatory Readiness",
      desc: "A structured system makes it easier to meet food safety laws and inspections.",
    },
    {
      icon: FaGlobe,
      title: "Export & Market Access",
      desc: "Internationally recognised, it supports entry into export and institutional markets.",
    },
    {
      icon: FaRecycle,
      title: "Fewer Recalls & Wastage",
      desc: "Traceability and controls reduce product rejection, recalls and wastage.",
    },
    {
      icon: FaClipboardCheck,
      title: "HACCP Built In",
      desc: "Hazard analysis and critical control points are part of the system, not a separate effort.",
    },
  ],

  clauses: [
    { no: "4", title: "Context of the Organisation", desc: "Understand your food chain role, interested parties and the scope of your FSMS." },
    { no: "5", title: "Leadership", desc: "Management commitment, food safety policy, roles and the food safety team leader." },
    { no: "6", title: "Planning", desc: "Risks and opportunities, food safety objectives and planning of changes." },
    { no: "7", title: "Support", desc: "Resources, competence, awareness, communication and documented information." },
    { no: "8", title: "Operation", desc: "Prerequisite programmes, traceability, hazard analysis, HACCP plan, emergency response and recall." },
    { no: "9", title: "Performance Evaluation", desc: "Monitoring, verification, internal audit and management review." },
    { no: "10", title: "Improvement", desc: "Nonconformity, corrective action, continual improvement and updating the FSMS." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select ISO 22000." },
    { title: "Expert Consultation", desc: "Our team reviews your products, process flow and facility to understand your food safety needs." },
    { title: "Hazard Analysis & Documentation", desc: "Hazards are analysed and the food safety policy, prerequisite programmes, HACCP plan and SOPs are prepared." },
    { title: "Implementation & Internal Audit", desc: "The system is put into practice and checked internally before the certification audit." },
    { title: "Certification Audit", desc: "An independent certification body audits your system against ISO 22000." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 22000 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "FSSAI licence or registration, if applicable",
    "List of products and a simple process flow",
    "Scope of activities, premises details and number of employees",
  ],

  faqs: [
    {
      q: "What is ISO 22000 certification?",
      a: "It is an internationally recognised certification showing that your organisation runs a Food Safety Management System that meets the requirements of ISO 22000. It is granted by an independent certification body after an audit.",
    },
    {
      q: "Does ISO 22000 replace the FSSAI licence?",
      a: "No. ISO 22000 does not replace the FSSAI licence or any legal requirement. It is a voluntary standard that helps you manage food safety in an organised way and meet your legal obligations.",
    },
    {
      q: "Does ISO 22000 include HACCP?",
      a: "Yes. ISO 22000 includes HACCP principles along with prerequisite programmes and a management system approach, so you do not need to run them separately.",
    },
    {
      q: "What is the difference between ISO 22000 and FSSC 22000?",
      a: "FSSC 22000 is a separate certification scheme built on ISO 22000, with sector-specific prerequisite programmes and extra scheme requirements. Some global buyers ask for it. ISO 22000 is a good starting point for most food businesses.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 22000 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "Is a new version of ISO 22000 coming?",
      a: "A revision is in progress and is at draft stage. ISO 22000:2018 remains the certifiable edition until the new one is published. Please confirm transition details with the certification body once it is released.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso22000;