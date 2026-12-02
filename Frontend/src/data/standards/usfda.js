// src/data/standards/usfda.js
import {
  FaGlobe,
  FaFileContract,
  FaUserCheck,
  FaShieldAlt,
  FaBalanceScale,
  FaClipboardCheck,
} from "react-icons/fa";

const usfda = {
  headline: "US FDA Registration for Indian Exporters",
  fullName: "US Food & Drug Administration (FDA) Registration & Compliance",
  tagline:
    "Export to the United States with confidence. Register your facility, appoint a US Agent and prepare your products, labels and records for FDA rules, with expert guidance from start to finish.",

  updateNote:
    "The US FDA does not issue an \"FDA certificate\", and registration does not mean FDA approval or endorsement. Food facility registrations must be renewed every two years between 1 October and 31 December of even-numbered years. The current window closes on 31 December 2026, and a registration not renewed by then expires. Foreign facilities must also name a US Agent. Our team will guide you on what applies to your products.",

  quickFacts: [
    { label: "Type", value: "FDA registration & compliance" },
    { label: "Applies to", value: "Food, drug, device & more" },
    { label: "Food registration fee", value: "No FDA fee" },
    { label: "Our support", value: "100% online guidance" },
  ],

  about: [
    "If you manufacture, process, pack or hold food for consumption in the United States, your facility generally must register with the FDA before exporting. Foreign facilities must also designate a US Agent, who acts as the FDA's point of contact in the US, and provide a valid facility identifier, currently a DUNS number.",
    "Registration is only the first step. Food facilities must also meet US rules such as preventive controls under FSMA, labelling requirements, prior notice of imports and records, and US importers must verify their foreign suppliers. Drugs, medical devices and cosmetics have their own separate FDA registration and listing rules, and some fees apply to those.",
  ],

  whoNeeds: [
    "Spice & Masala Exporters",
    "Packaged Food & Snack Makers",
    "Edible Oil & Cereal Processors",
    "Seafood Processors",
    "Dietary Supplement Makers",
    "Beverage & Juice Makers",
    "Medical Device Makers",
    "Pharma & API Manufacturers",
  ],

  benefits: [
    {
      icon: FaGlobe,
      title: "Access to the US Market",
      desc: "Meet the registration requirements that let your products enter one of the world's largest markets.",
    },
    {
      icon: FaFileContract,
      title: "Fewer Shipment Delays",
      desc: "Correct registration, labels and notices help avoid holds and refusals at the port.",
    },
    {
      icon: FaUserCheck,
      title: "Importer & Buyer Confidence",
      desc: "US importers prefer suppliers with valid registration and organised compliance records.",
    },
    {
      icon: FaShieldAlt,
      title: "Stronger Food Safety Systems",
      desc: "Preventive controls improve safety and reduce the risk of problems in the supply chain.",
    },
    {
      icon: FaBalanceScale,
      title: "Regulatory Clarity",
      desc: "Know exactly which FDA rules apply to your product category, and which do not.",
    },
    {
      icon: FaClipboardCheck,
      title: "Inspection-Ready Records",
      desc: "Well-kept records make FDA requests and importer audits much easier to handle.",
    },
  ],

  clausesEyebrow: "Key Requirements",
  clausesTitle: "What does US FDA compliance involve?",
  clausesSubtitle:
    "The exact steps depend on your product category. For food exporters, these are the main requirements.",
  clauses: [
    { no: "1", title: "Facility Registration", desc: "Register each facility that makes, processes, packs or holds food for the US, and renew it every two years." },
    { no: "2", title: "US Agent", desc: "Foreign facilities must designate a US Agent located in the United States as the FDA's contact." },
    { no: "3", title: "Unique Facility Identifier", desc: "A valid DUNS number is used to identify your facility during registration." },
    { no: "4", title: "Prior Notice of Imports", desc: "Food shipments to the US need advance notice to the FDA before they arrive." },
    { no: "5", title: "FSMA Preventive Controls", desc: "A food safety plan with hazard analysis and risk-based preventive controls, prepared by a qualified individual." },
    { no: "6", title: "Labelling Compliance", desc: "Labels must meet US rules, including ingredient statements, allergens and Nutrition Facts, where applicable." },
    { no: "7", title: "Importer Verification (FSVP)", desc: "US importers must verify that foreign suppliers produce food meeting US safety standards." },
    { no: "8", title: "Records & Inspections", desc: "Keep records and be ready for FDA requests and possible inspections of foreign facilities." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select US FDA." },
    { title: "Expert Consultation", desc: "Our team identifies your FDA product category, the rules that apply and any exemptions." },
    { title: "Facility Registration & US Agent", desc: "We guide you on getting a DUNS number, appointing a US Agent and submitting your registration." },
    { title: "Compliance Preparation", desc: "Your food safety plan, label review and records are checked against FDA requirements." },
    { title: "Importer & Shipment Readiness", desc: "We guide you on working with your US importer, prior notice and shipping documents." },
    { title: "Renewals & Ongoing Support", desc: "We help you keep registration, agent details and records up to date, including biennial renewal." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Facility name and full address, with DUNS number if you already have one",
    "FSSAI licence or other product licence, if applicable",
    "List of products with categories, HS codes, labels and ingredient lists",
    "Details of your US importer or buyer, if known",
  ],

  faqs: [
    {
      q: "Does the FDA give an \"FDA certificate\"?",
      a: "No. The FDA registers facilities, but it does not certify or approve them, and registration does not mean FDA approval. Products and labels should not claim to be \"FDA approved\" because of registration.",
    },
    {
      q: "Who needs to register with the FDA?",
      a: "Facilities that manufacture, process, pack or hold food for consumption in the US generally need to register, including foreign facilities. Some exemptions apply, so we check your specific case. Drugs, medical devices and cosmetics have their own rules.",
    },
    {
      q: "Is there a fee for FDA food facility registration?",
      a: "No. The FDA does not charge a fee for food facility registration or renewal. Other categories, such as medical device establishments, have their own fees.",
    },
    {
      q: "What is a US Agent and do I need one?",
      a: "A US Agent is a person or company in the United States who acts as the FDA's contact for a foreign facility. Foreign food facilities must designate one when they register. We guide you on choosing and appointing one.",
    },
    {
      q: "When must food facility registration be renewed?",
      a: "Every two years, between 1 October and 31 December of even-numbered years. If a registration is not renewed by 11:59 PM on 31 December of that year, it expires.",
    },
    {
      q: "Are there extra requirements for some foods?",
      a: "Yes. Some categories, such as low-acid canned foods and acidified foods, need additional process filings, and dietary supplements, seafood and juices have their own specific rules.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default usfda;