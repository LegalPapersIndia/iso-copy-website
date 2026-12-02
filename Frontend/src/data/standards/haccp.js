// src/data/standards/haccp.js
import {
  FaShieldAlt,
  FaGlobe,
  FaBalanceScale,
  FaRecycle,
  FaClipboardCheck,
  FaUserCheck,
} from "react-icons/fa";

const haccp = {
  headline: "HACCP Certification in India",
  fullName: "Hazard Analysis & Critical Control Points",
  tagline:
    "Find and control food safety hazards before they reach your customer. Build a documented HACCP system that buyers, exporters and auditors trust, with expert support from application to certificate.",

  updateNote:
    "HACCP is based on the Codex Alimentarius General Principles of Food Hygiene and its HACCP annex, and India's BIS aligned its food hygiene standard (IS 2491) with the latest Codex text in 2024. HACCP is a food safety method and does not replace an FSSAI licence or registration. Our team will guide you on what applies to your business.",

  quickFacts: [
    { label: "Method", value: "Hazard Analysis & Critical Control Points" },
    { label: "Based on", value: "Codex Alimentarius principles" },
    { label: "Certificate validity", value: "Generally 3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "HACCP is a preventive food safety system. Instead of only testing the final product, it looks at every step of your process, identifies where biological, chemical or physical hazards can occur, and puts controls at the critical points where they can be prevented or removed.",
    "It follows seven internationally accepted principles, preceded by preparation steps such as forming a HACCP team, describing the product and drawing the process flow. HACCP certification is awarded by an independent certification body after a successful audit of your system.",
  ],

  whoNeeds: [
    "Food Manufacturers & Processors",
    "Seafood & Meat Processors",
    "Dairy & Beverage Units",
    "Bakery & Confectionery",
    "Fruit, Vegetable & Spice Processors",
    "Restaurants & Cloud Kitchens",
    "Caterers & Central Kitchens",
    "Food Exporters",
  ],

  benefits: [
    {
      icon: FaShieldAlt,
      title: "Prevent Hazards Early",
      desc: "Controls at critical points stop contamination before it reaches the customer.",
    },
    {
      icon: FaGlobe,
      title: "Export & Buyer Requirements",
      desc: "Many export markets and large buyers expect HACCP from food suppliers.",
    },
    {
      icon: FaBalanceScale,
      title: "Supports Food Law Compliance",
      desc: "A documented system helps you meet hygiene and safety expectations under food regulations.",
    },
    {
      icon: FaRecycle,
      title: "Less Waste & Fewer Recalls",
      desc: "Catching problems at the source reduces rejected batches, wastage and recalls.",
    },
    {
      icon: FaClipboardCheck,
      title: "Clear, Documented Control",
      desc: "Monitoring records and corrective actions make audits and inspections easier.",
    },
    {
      icon: FaUserCheck,
      title: "Customer Confidence",
      desc: "A certified HACCP system shows customers that food safety is managed, not left to chance.",
    },
  ],

  clausesEyebrow: "7 Principles",
  clausesTitle: "The 7 principles of HACCP",
  clausesSubtitle:
    "HACCP is built on seven internationally accepted principles that turn food safety into a controlled, documented system.",
  clauses: [
    { no: "1", title: "Conduct a Hazard Analysis", desc: "Identify biological, chemical and physical hazards at every step and decide which are significant." },
    { no: "2", title: "Determine Critical Control Points", desc: "Find the steps where a control is essential to prevent or eliminate a hazard." },
    { no: "3", title: "Establish Critical Limits", desc: "Set clear limits, such as temperature or time, that must be met at each critical control point." },
    { no: "4", title: "Establish Monitoring Procedures", desc: "Decide how, how often and by whom each critical control point is checked." },
    { no: "5", title: "Establish Corrective Actions", desc: "Define what to do when monitoring shows a limit has not been met." },
    { no: "6", title: "Establish Verification Procedures", desc: "Confirm through audits, calibration and testing that the system works as planned." },
    { no: "7", title: "Documentation & Record Keeping", desc: "Keep records that prove the HACCP plan is being followed." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select HACCP." },
    { title: "Expert Consultation", desc: "Our team helps form your HACCP team and describes your products, intended use and process flow." },
    { title: "Hazard Analysis & HACCP Plan", desc: "Hazards are analysed, critical control points and limits are set, and your HACCP plan is prepared." },
    { title: "Documentation & Training", desc: "Monitoring formats and SOPs are prepared and your staff are trained on their roles." },
    { title: "Implementation & Verification", desc: "The system runs in practice and is verified through an internal audit." },
    { title: "Certification Audit & Certificate", desc: "An independent certification body audits your system, and the certificate is issued on successful compliance." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "FSSAI licence or registration, if applicable",
    "List of products with main ingredients and a process flow chart",
    "Premises layout, key equipment and number of employees",
  ],

  faqs: [
    {
      q: "What is HACCP certification?",
      a: "It shows that your organisation has a HACCP-based food safety system that identifies and controls food hazards, verified by an independent certification body through an audit.",
    },
    {
      q: "Is HACCP certification mandatory in India?",
      a: "It is not required by law for every food business. However, food businesses are expected to follow hygiene and safety practices, and a HACCP certificate is often needed for exports in categories like seafood and meat, for large manufacturers, or by specific buyers.",
    },
    {
      q: "Does HACCP replace the FSSAI licence?",
      a: "No. HACCP is a food safety method and does not replace an FSSAI licence or registration, which you need to operate a food business.",
    },
    {
      q: "What is the difference between HACCP and ISO 22000?",
      a: "HACCP focuses on identifying and controlling food hazards. ISO 22000 is a complete food safety management system that includes HACCP principles along with prerequisite programmes and management system requirements. Many businesses start with HACCP and move to ISO 22000.",
    },
    {
      q: "What is a Critical Control Point (CCP)?",
      a: "A CCP is a step in your process where a control is essential to prevent, eliminate or reduce a food safety hazard to an acceptable level, for example the cooking temperature that kills harmful bacteria.",
    },
    {
      q: "How long is the certificate valid?",
      a: "HACCP certificates are generally valid for three years, with surveillance audits every year, though this can depend on the certification body.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default haccp;