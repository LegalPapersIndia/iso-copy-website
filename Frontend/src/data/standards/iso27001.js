// src/data/standards/iso27001.js
import {
  FaLock,
  FaUserCheck,
  FaFileContract,
  FaBalanceScale,
  FaExclamationTriangle,
  FaServer,
} from "react-icons/fa";

const iso27001 = {
  headline: "ISO 27001 Certification in India",
  fullName: "Information Security Management System (ISMS)",
  tagline:
    "Protect your business data, win the trust of IT and corporate clients and show that information security is built into the way you work, with expert support from application to certificate.",

  updateNote:
    "ISO/IEC 27001:2022 (with its 2024 climate action amendment) is the current edition for certification. The older ISO 27001:2013 edition is no longer valid for certification. Our team will make sure your application follows the right edition.",

  quickFacts: [
    { label: "Standard", value: "ISO/IEC 27001 – ISMS" },
    { label: "Current edition", value: "ISO/IEC 27001:2022" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 27001 is the international standard for Information Security Management Systems. It helps an organisation protect the confidentiality, integrity and availability of its information, whether it is stored on paper, in computers or in the cloud.",
    "The standard is risk-based: you identify your information security risks and choose controls to treat them. Annex A offers a reference set of 93 controls grouped into four themes: organisational, people, physical and technological. Certification is awarded by an independent certification body after a successful audit.",
  ],

  whoNeeds: [
    "IT & Software Companies",
    "SaaS & Cloud Providers",
    "BPO & Call Centres",
    "Fintech & Financial Services",
    "Healthcare & Pharma",
    "E-commerce Businesses",
    "Consultancies & Law Firms",
    "Data & Managed Service Providers",
  ],

  benefits: [
    {
      icon: FaLock,
      title: "Protect Business Data",
      desc: "Controls for access, encryption and monitoring keep customer and company data secure.",
    },
    {
      icon: FaUserCheck,
      title: "Client Trust",
      desc: "Enterprise and overseas clients gain confidence that their information is handled safely.",
    },
    {
      icon: FaFileContract,
      title: "Win IT Tenders & Contracts",
      desc: "Many corporate buyers and IT tenders ask vendors for ISO 27001 as a minimum requirement.",
    },
    {
      icon: FaBalanceScale,
      title: "Legal & Contractual Support",
      desc: "Helps you organise your obligations under data protection laws, such as India's DPDP Act, and client contracts.",
    },
    {
      icon: FaExclamationTriangle,
      title: "Lower Breach Risk",
      desc: "A tested risk process and incident handling reduce the chance and impact of security incidents.",
    },
    {
      icon: FaServer,
      title: "Business Continuity",
      desc: "Clear roles and recovery plans keep your operations running when something goes wrong.",
    },
  ],

  clauses: [
    { no: "4", title: "Context of the Organisation", desc: "Understand your business, interested parties and the scope of your ISMS." },
    { no: "5", title: "Leadership", desc: "Management commitment, information security policy, roles and responsibilities." },
    { no: "6", title: "Planning", desc: "Risk assessment and treatment, Statement of Applicability, objectives and planning of changes." },
    { no: "7", title: "Support", desc: "Resources, competence, awareness, communication and documented information." },
    { no: "8", title: "Operation", desc: "Carrying out risk assessments and risk treatment in day-to-day operations." },
    { no: "9", title: "Performance Evaluation", desc: "Monitoring, internal audit and management review." },
    { no: "10", title: "Improvement", desc: "Nonconformity, corrective action and continual improvement." },
    { no: "A", title: "Annex A Controls", desc: "93 reference controls across organisational, people, physical and technological themes." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select ISO 27001." },
    { title: "Expert Consultation", desc: "Our team understands your business, systems and data to define the scope of your ISMS." },
    { title: "Risk Assessment & Documentation", desc: "Information security risks are assessed and the policy, Statement of Applicability and procedures are prepared." },
    { title: "Implementation & Internal Audit", desc: "Controls are put in place and checked through an internal audit and management review." },
    { title: "Certification Audit", desc: "An independent certification body audits your ISMS against ISO 27001 in two stages." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 27001 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "Incorporation certificate / Partnership deed (as applicable)",
    "Scope of services, locations and systems to be covered",
    "Basic details: number of employees, IT assets and key processes",
  ],

  faqs: [
    {
      q: "What is ISO 27001 certification?",
      a: "It is an internationally recognised certification showing that your organisation runs an Information Security Management System that meets the requirements of ISO/IEC 27001. It is granted by an independent certification body after an audit.",
    },
    {
      q: "Is ISO 27001 mandatory in India?",
      a: "It is not a legal requirement for every business, but many corporate clients, IT tenders and overseas customers ask vendors for it. It also helps you manage your duties under data protection laws.",
    },
    {
      q: "Does ISO 27001 mean we comply with data protection law?",
      a: "No. ISO 27001 does not replace any legal requirement, but it gives you an organised system to manage security and support your legal and contractual obligations.",
    },
    {
      q: "What are Annex A controls?",
      a: "Annex A is a reference list of 93 information security controls grouped into organisational, people, physical and technological themes. You choose the controls that fit your risks and record them in the Statement of Applicability.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 27001 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "Is there a newer version than ISO 27001:2022?",
      a: "ISO/IEC 27001:2022 is the current edition for certification, and it includes a 2024 amendment on climate action. The older 2013 edition can no longer be used for certification.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso27001;