// src/data/standards/ce.js
import {
  FaGlobe,
  FaBalanceScale,
  FaUserCheck,
  FaShieldAlt,
  FaFileContract,
  FaClipboardCheck,
} from "react-icons/fa";

const ce = {
  headline: "CE Marking Certification in India",
  fullName: "European Conformity (CE) Marking",
  tagline:
    "Sell your products legally in the European Economic Area. Identify the EU rules that apply, prepare your technical file and declaration, and get your product CE-ready with expert support from start to finish.",

  updateNote:
    "The EU's new Machinery Regulation (EU) 2023/1230 applies from 20 January 2027 and replaces the Machinery Directive, with updated safety, cybersecurity and digital requirements. Other EU rules, such as the Cyber Resilience Act, are also being phased in for connected products. CE marking is a legal requirement for many product categories sold in the EEA, and the right route depends on your product. Our team will help you identify the rules that apply.",

  quickFacts: [
    { label: "Applies to", value: "Products sold in the EU / EEA" },
    { label: "Route", value: "Self-declaration or notified body, by product" },
    { label: "Key outcome", value: "EU Declaration of Conformity + CE mark" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "CE marking shows that a product meets the EU's health, safety and environmental protection requirements and can be sold freely across the European Economic Area, which covers the EU countries plus Iceland, Liechtenstein and Norway. It is required for many product groups, such as machinery, electrical and electronic equipment, toys, medical devices, personal protective equipment, construction products and pressure equipment.",
    "CE marking is not an ISO certificate. The manufacturer is responsible for checking which EU rules apply, assessing conformity, preparing technical documentation and issuing an EU Declaration of Conformity. For many products the manufacturer can do this on its own, while higher-risk products need a third-party notified body. Manufacturers outside the EU often also need an EU authorised representative or importer.",
  ],

  whoNeeds: [
    "Machinery & Equipment Makers",
    "Electrical & Electronics Makers",
    "Medical Device Makers",
    "Toys & Child Product Makers",
    "PPE & Safety Gear Makers",
    "Construction Product Makers",
    "Pressure Equipment & Valves",
    "Exporters of Industrial Goods",
  ],

  benefits: [
    {
      icon: FaGlobe,
      title: "Access to the EU / EEA Market",
      desc: "CE marking lets you place covered products on the market in all EEA countries.",
    },
    {
      icon: FaBalanceScale,
      title: "Legal Compliance",
      desc: "Meet the legal requirements for your product and avoid refusal, penalties or withdrawal.",
    },
    {
      icon: FaUserCheck,
      title: "Buyer Confidence",
      desc: "EU importers and distributors expect CE-marked, documented products from suppliers.",
    },
    {
      icon: FaShieldAlt,
      title: "Safer Products",
      desc: "Risk assessment and testing make your products safer for users.",
    },
    {
      icon: FaFileContract,
      title: "Smoother Customs & Distribution",
      desc: "A proper declaration and CE mark help your goods move through customs and sales channels.",
    },
    {
      icon: FaClipboardCheck,
      title: "Organised Technical File",
      desc: "Well-kept documentation is ready whenever authorities or buyers ask for it.",
    },
  ],

  clausesEyebrow: "CE Requirements",
  clausesTitle: "What does CE marking involve?",
  clausesSubtitle:
    "Getting a product CE-ready follows a clear path, from finding the right EU rules to marking the product.",
  clauses: [
    { no: "1", title: "Identify the Applicable Rules", desc: "Find which EU directives and regulations apply to your specific product." },
    { no: "2", title: "Check Essential Requirements & Standards", desc: "Understand the safety requirements and the harmonised standards that help you meet them." },
    { no: "3", title: "Risk Assessment", desc: "Identify hazards in your product and show how they are removed or reduced." },
    { no: "4", title: "Conformity Assessment", desc: "Assess the product yourself or involve a notified body, depending on the product's risk." },
    { no: "5", title: "Technical File", desc: "Prepare design drawings, test reports, risk assessment and instructions for use." },
    { no: "6", title: "EU Declaration of Conformity", desc: "Issue a formal declaration that the product meets all applicable requirements." },
    { no: "7", title: "Affix the CE Mark & Labelling", desc: "Place the CE mark on the product with the required labelling, in the correct form." },
    { no: "8", title: "Authorised Representative & Records", desc: "Appoint an EU representative where needed and keep technical documentation available for authorities." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select CE." },
    { title: "Expert Consultation", desc: "Our team understands your product, intended use and target countries, and identifies the EU rules that apply." },
    { title: "Gap Analysis & Risk Assessment", desc: "Your product is checked against the essential requirements and risks are assessed." },
    { title: "Testing & Technical File", desc: "Required tests are planned with laboratories and your technical file, manual and labels are prepared." },
    { title: "Conformity Assessment", desc: "Self-assessment or notified body involvement is carried out, depending on your product." },
    { title: "Declaration & CE Marking", desc: "The EU Declaration of Conformity is prepared and the CE mark is applied to your product." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "List of products with model numbers, specifications and intended use",
    "Drawings, circuit diagrams, bill of materials, user manual and labels, if available",
    "Existing test reports or certificates, and target EU / EEA countries or importer details, if known",
  ],

  faqs: [
    {
      q: "What is CE marking?",
      a: "CE marking is a mark on a product showing that the manufacturer declares it meets the applicable EU health, safety and environmental requirements. It allows the product to be sold in the European Economic Area.",
    },
    {
      q: "Is CE a certificate issued by an authority?",
      a: "Not in most cases. For many products the manufacturer assesses conformity and issues the EU Declaration of Conformity. A notified body certificate is needed only for certain higher-risk products or conformity routes.",
    },
    {
      q: "Is CE marking mandatory?",
      a: "It is mandatory for product categories covered by EU rules when they are sold in the EEA. Not every product needs it, so the first step is to confirm which rules apply to yours.",
    },
    {
      q: "Do I need a notified body?",
      a: "It depends on the product and the applicable rules. Many products can follow a self-assessment route, while higher-risk products such as certain machinery, medical devices or pressure equipment need a notified body.",
    },
    {
      q: "What is changing for machinery in 2027?",
      a: "The new Machinery Regulation (EU) 2023/1230 applies from 20 January 2027 and replaces the Machinery Directive. It brings updated safety requirements, including cybersecurity and digital documentation. Machinery placed on the market before that date follows the old directive. Please confirm the details for your product.",
    },
    {
      q: "How is CE different from ISO certification?",
      a: "ISO standards such as ISO 9001 certify your management system. CE marking is about the conformity of a specific product with EU requirements. ISO 9001 or ISO 13485 can support your CE work, but they do not replace it.",
    },
    {
      q: "Do Indian manufacturers need an EU representative?",
      a: "For many products, manufacturers outside the EU need an EU authorised representative, importer or other responsible person. The exact requirement depends on the product rules.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business and product details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default ce;