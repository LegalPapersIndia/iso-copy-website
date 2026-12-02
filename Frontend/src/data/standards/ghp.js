// src/data/standards/ghp.js
import {
  FaBalanceScale,
  FaShieldAlt,
  FaUserCheck,
  FaRecycle,
  FaClipboardCheck,
  FaUsers,
} from "react-icons/fa";

const ghp = {
  headline: "GHP Certification in India",
  fullName: "Good Hygiene Practices",
  tagline:
    "Keep your kitchen, plant or store clean, safe and inspection-ready. Build the hygiene basics every food business needs, with expert support from gap analysis to certification.",

  updateNote:
    "Good Hygiene Practices (GHP) are a legal requirement for food businesses in India under Schedule 4 of the FSS (Licensing and Registration of Food Businesses) Regulations, 2011, which FSSAI revised and simplified in 2018. GHP certification is voluntary and does not replace an FSSAI licence or registration. Our team will guide you on the requirements for your type of business.",

  quickFacts: [
    { label: "Focus", value: "Hygiene & sanitation in food handling" },
    { label: "Legal basis", value: "FSSAI Schedule 4 (GMP/GHP)" },
    { label: "Certification", value: "Voluntary, third-party" },
    { label: "Process", value: "100% online support" },
  ],

  about: [
    "Good Hygiene Practices (GHP) are the basic conditions and habits that keep food safe and suitable at every step of the food chain. They cover premises, water, equipment, cleaning, pest control, personal hygiene, storage, transport and waste.",
    "In India, FSSAI's Schedule 4 sets out GMP and GHP requirements that food businesses must follow, and they vary by type of business and licence category. GHP is also the foundation on which systems like HACCP and ISO 22000 are built. Third-party certification, such as the voluntary IndiaGHP scheme developed by the Quality Council of India, helps you show your compliance.",
  ],

  whoNeeds: [
    "Food Manufacturers",
    "Restaurants & Cafes",
    "Cloud Kitchens & Caterers",
    "Bakeries & Sweet Shops",
    "Food Retailers & Wholesalers",
    "Warehouses & Cold Storage",
    "Food Transporters",
    "Dairy & Meat Units",
  ],

  benefits: [
    {
      icon: FaBalanceScale,
      title: "Meet FSSAI Hygiene Rules",
      desc: "Be organised and confident about the hygiene requirements that apply to your business.",
    },
    {
      icon: FaShieldAlt,
      title: "Safer Food",
      desc: "Clean premises and good habits reduce the risk of contamination and food-borne illness.",
    },
    {
      icon: FaUserCheck,
      title: "Customer Trust",
      desc: "Visible hygiene standards build confidence with customers, buyers and partners.",
    },
    {
      icon: FaRecycle,
      title: "Less Spoilage & Waste",
      desc: "Proper storage, cleaning and handling reduce spoilage, complaints and wastage.",
    },
    {
      icon: FaClipboardCheck,
      title: "Inspection Readiness",
      desc: "Checklists and records make food safety inspections and audits far smoother.",
    },
    {
      icon: FaUsers,
      title: "Trained, Disciplined Staff",
      desc: "Clear hygiene rules and training help every team member handle food correctly.",
    },
  ],

  clausesEyebrow: "Key Areas",
  clausesTitle: "What does GHP cover?",
  clausesSubtitle:
    "GHP looks at everything that can affect the hygiene of your food, from the building to the people who handle it.",
  clauses: [
    { no: "1", title: "Premises & Facilities", desc: "Location, layout, floors, walls, lighting, ventilation and separation of areas." },
    { no: "2", title: "Water & Utilities", desc: "Safe drinking-quality water, ice, drainage and supporting utilities." },
    { no: "3", title: "Equipment & Maintenance", desc: "Food-safe equipment that is kept clean, maintained and in good condition." },
    { no: "4", title: "Cleaning, Sanitation & Pest Control", desc: "Cleaning schedules, safe use of chemicals and measures to keep pests out." },
    { no: "5", title: "Personal Hygiene", desc: "Health of food handlers, clean clothing, handwashing and hygienic habits." },
    { no: "6", title: "Food Handling, Storage & Transport", desc: "Separating raw and cooked food, temperature control, first-in-first-out and safe transport." },
    { no: "7", title: "Waste Management", desc: "Proper collection, storage and disposal of waste to avoid contamination." },
    { no: "8", title: "Training & Records", desc: "Trained staff and supervisors, with records that show practices are followed." },
  ],

  process: [
    { title: "Submit Application", desc: "Fill the short online form with your business details and select GHP." },
    { title: "Expert Consultation & Gap Analysis", desc: "Our team reviews your premises and practices against the hygiene requirements that apply to you." },
    { title: "Documentation & Formats", desc: "Cleaning schedules, checklists, pest control and hygiene records are prepared for your operations." },
    { title: "Training", desc: "Food handlers are trained, and supervisors are guided on FSSAI's FoSTaC food safety training." },
    { title: "Implementation & Mock Audit", desc: "Practices are put in place and checked through an internal mock audit." },
    { title: "Audit & Certificate", desc: "An independent certification body audits your hygiene system, and the certificate is issued on successful compliance." },
  ],

  documents: [
    "PAN card of the business / owner",
    "Aadhaar or ID of the authorised person",
    "Business registration proof (GST / Udyam / Shop Act)",
    "Business address proof",
    "FSSAI licence or registration, if applicable",
    "Premises layout or photographs and list of products handled",
    "Number of employees, water test report and pest control details, if available",
  ],

  faqs: [
    {
      q: "What is GHP certification?",
      a: "It shows that your food business follows Good Hygiene Practices, verified by an independent certification body through an audit. It is a voluntary certification that builds trust with customers and buyers.",
    },
    {
      q: "Are Good Hygiene Practices mandatory in India?",
      a: "Following GMP and GHP is mandatory for food businesses under Schedule 4 of the FSSAI licensing and registration regulations. The third-party GHP certificate itself is voluntary.",
    },
    {
      q: "Does GHP replace the FSSAI licence?",
      a: "No. GHP certification does not replace an FSSAI licence or registration, which you need to run a food business.",
    },
    {
      q: "What is the difference between GHP and GMP?",
      a: "GHP focuses on hygiene and sanitation, while GMP covers how food is manufactured and controlled. FSSAI's Schedule 4 combines them as GMP/GHP requirements.",
    },
    {
      q: "How is GHP different from HACCP?",
      a: "GHP is the basic hygiene foundation. HACCP then controls specific hazards at critical points in your process. They work best together, and ISO 22000 combines both.",
    },
    {
      q: "What is the FSSAI Hygiene Rating Scheme?",
      a: "It is a separate FSSAI scheme under the Eat Right India movement, where food service and retail businesses are audited and given a hygiene rating. Following GHP helps you prepare for it.",
    },
    {
      q: "What do I need to apply?",
      a: "Just submit the online form with your business details. Our experts will tell you exactly which documents are needed and guide you through each step.",
    },
  ],
};

export default ghp;