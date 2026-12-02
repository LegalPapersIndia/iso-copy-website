// src/data/standards/iso21001.js
import {
  FaGraduationCap,
  FaUserCheck,
  FaClipboardCheck,
  FaAward,
  FaChalkboardTeacher,
  FaUniversalAccess,
} from "react-icons/fa";

const iso21001 = {
  headline: "ISO 21001 Certification in India",
  fullName: "Educational Organisations Management System (EOMS)",
  tagline:
    "Put learners at the centre of your institution. Improve teaching quality, build trust with parents and students, and show that your school, college or institute runs on a recognised international standard.",

  updateNote:
    "ISO 21001:2025 (second edition, published July 2025) is the current edition and replaces ISO 21001:2018 and its 2024 amendment. New certifications are carried out against the 2025 edition. Transition deadlines for existing ISO 21001:2018 certificates are set by certification bodies and generally end by mid-2028 at the latest. Our team will guide you on the right path.",

  quickFacts: [
    { label: "Standard", value: "ISO 21001 – EOMS" },
    { label: "Current edition", value: "ISO 21001:2025" },
    { label: "Certificate validity", value: "3 years + annual surveillance audits" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "ISO 21001 is the international management system standard made specially for educational organisations. It helps institutions plan, deliver and improve educational products and services so that they meet the needs of learners and other beneficiaries such as parents, employers and society.",
    "It is built on the same structure as ISO 9001 and ISO 14001, so it is easy to combine with them. Its key idea is a strong focus on learners, including those with special educational needs. Certification is awarded by an independent certification body after a successful audit.",
  ],

  whoNeeds: [
    "Schools & Preschools",
    "Colleges & Universities",
    "Coaching & Training Institutes",
    "Vocational & Skill Centres",
    "Online Education Platforms",
    "Corporate Training Providers",
    "Education Trusts & Societies",
    "Professional & Technical Institutes",
  ],

  benefits: [
    {
      icon: FaGraduationCap,
      title: "Learner-Focused Quality",
      desc: "Teaching, assessment and support are planned around what learners actually need.",
    },
    {
      icon: FaUserCheck,
      title: "Parent & Student Trust",
      desc: "A recognised certificate shows families that your institution follows a proven quality system.",
    },
    {
      icon: FaAward,
      title: "Stronger Credibility",
      desc: "Helps you stand out for admissions, partnerships and quality reviews in a competitive field.",
    },
    {
      icon: FaChalkboardTeacher,
      title: "Staff Competence",
      desc: "Clear roles, training and evaluation help teachers and staff perform at their best.",
    },
    {
      icon: FaUniversalAccess,
      title: "Inclusive Education",
      desc: "Encourages attention to learners with special needs and to accessibility for all.",
    },
    {
      icon: FaClipboardCheck,
      title: "Better Governance",
      desc: "Defined processes, records and reviews make your institution easier to manage and audit.",
    },
  ],

  clauses: [
    { no: "4", title: "Context of the Organisation", desc: "Understand learners, other beneficiaries and interested parties, and define the scope of your EOMS." },
    { no: "5", title: "Leadership", desc: "Management commitment, policy, roles and a clear focus on learners and other beneficiaries." },
    { no: "6", title: "Planning", desc: "Risks and opportunities, educational objectives and planning of changes." },
    { no: "7", title: "Support", desc: "Resources, staff competence, awareness, communication and documented information." },
    { no: "8", title: "Operation", desc: "Design, development and delivery of educational products and services, plus control of outsourced processes." },
    { no: "9", title: "Performance Evaluation", desc: "Monitoring learner and beneficiary satisfaction, internal audit and management review." },
    { no: "10", title: "Improvement", desc: "Nonconformity, corrective action and continual improvement." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your institution's details and select ISO 21001." },
    { title: "Expert Consultation", desc: "Our team reviews your courses, campuses and processes to understand your institution." },
    { title: "Documentation", desc: "Policy, procedures and records are prepared to fit how your institution works." },
    { title: "Implementation & Internal Audit", desc: "The system is put into practice and checked through an internal audit and management review." },
    { title: "Certification Audit", desc: "An independent certification body audits your EOMS against ISO 21001." },
    { title: "Certificate Issued", desc: "On a successful audit you receive your ISO 21001 certificate, followed by annual surveillance audits." },
  ],

  documents: [
    "PAN card of the institution / trust / owner",
    "Aadhaar or ID of the authorised person",
    "Registration proof (Trust / Society / Company / Udyam, as applicable)",
    "Institution address proof",
    "Affiliation or recognition certificate, if applicable",
    "Scope: courses offered, campuses and number of learners",
    "Basic details: number of teaching and non-teaching staff",
  ],

  faqs: [
    {
      q: "What is ISO 21001 certification?",
      a: "It is an internationally recognised certification showing that your educational organisation runs a management system that meets the requirements of ISO 21001. It is granted by an independent certification body after an audit.",
    },
    {
      q: "Is ISO 21001 mandatory for schools and colleges?",
      a: "No. It is a voluntary standard. It does not replace any affiliation, recognition or legal requirement, but it helps you run and improve your institution in an organised, learner-focused way.",
    },
    {
      q: "How is ISO 21001 different from ISO 9001?",
      a: "ISO 9001 is a general quality standard for any business. ISO 21001 is made for education, with a specific focus on learners and other beneficiaries, including learners with special educational needs.",
    },
    {
      q: "What is new in ISO 21001:2025?",
      a: "The 2025 edition is a limited revision. It keeps the learner-centred approach, strengthens governance and risk-based thinking, and brings in sustainability and climate considerations more fully than the 2018 text.",
    },
    {
      q: "We already hold an ISO 21001:2018 certificate. What should we do?",
      a: "Existing certificates must move to the 2025 edition within the transition period set by your certification body, which generally ends by mid-2028 at the latest. Some certification bodies set earlier cut-offs, so please confirm the dates with yours. Our team can help you plan the transition.",
    },
    {
      q: "How long is the certificate valid?",
      a: "An ISO 21001 certificate is generally valid for three years, with surveillance audits every year and a recertification audit at the end of the cycle.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your institution's details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default iso21001;