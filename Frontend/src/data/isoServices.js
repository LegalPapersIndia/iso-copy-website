// src/data/isoServices.js
import {
  FaAward,
  FaLeaf,
  FaHardHat,
  FaUtensils,
  FaShieldAlt,
  FaHeartbeat,
  FaBolt,
  FaGraduationCap,
  FaIndustry,
  FaFlagUsa,
  FaMosque,
  FaMicroscope,
  FaHandsWash,
  FaProjectDiagram,
  FaCertificate,
  FaThLarge,
} from "react-icons/fa";

export const OTHER_STANDARD = "Other ISO Standard";

// Saare standards ek jagah. Form ke dropdown ki values yahin se aati hain.
// Naya standard add karna ho to yahan ek line aur neeche isoServices me ek card add karo.
const STD = {
  iso9001: "ISO 9001 – Quality Management System",
  iso14001: "ISO 14001 – Environmental Management System",
  iso45001: "ISO 45001 – Occupational Health & Safety",
  iso22000: "ISO 22000 – Food Safety Management System",
  iso27001: "ISO 27001 – Information Security Management",
  iso13485: "ISO 13485 – Medical Devices Quality Management",
  iso50001: "ISO 50001 – Energy Management System",
  iso21001: "ISO 21001 – Educational Organisations Management",
  gmp: "GMP – Good Manufacturing Practice",
  usfda: "US FDA Certification",
  halal: "Halal Certification",
  haccp: "HACCP – Hazard Analysis & Critical Control Points",
  ghp: "GHP – Good Hygiene Practice",
  cmmi: "CMMI – Capability Maturity Model Integration",
  ce: "CE Certification",
  other: OTHER_STANDARD, // hamesha last me
};

// Form ke ISO Standard dropdown ki values
export const isoStandardOptions = Object.values(STD);

// Home page ke 15 service cards
export const isoServices = [
  {
    slug: "iso-9001",
    code: "ISO 9001",
    title: "Quality Management",
    desc: "Consistent quality, happy customers and tender-ready credibility.",
    icon: FaAward,
    hot: true,
    standard: STD.iso9001,
  },
  {
    slug: "iso-14001",
    code: "ISO 14001",
    title: "Environmental Management",
    desc: "Reduce environmental impact and meet green compliance needs.",
    icon: FaLeaf,
    hot: false,
    standard: STD.iso14001,
  },
  {
    slug: "iso-45001",
    code: "ISO 45001",
    title: "Occupational Health & Safety",
    desc: "Safer workplaces, fewer incidents and better legal compliance.",
    icon: FaHardHat,
    hot: true,
    standard: STD.iso45001,
  },
  {
    slug: "iso-22000",
    code: "ISO 22000",
    title: "Food Safety Management",
    desc: "Food safety systems for manufacturers, processors and caterers.",
    icon: FaUtensils,
    hot: false,
    standard: STD.iso22000,
  },
  {
    slug: "iso-27001",
    code: "ISO 27001",
    title: "Information Security",
    desc: "Protect business data and build trust with IT and corporate clients.",
    icon: FaShieldAlt,
    hot: false,
    standard: STD.iso27001,
  },
  {
    slug: "iso-13485",
    code: "ISO 13485",
    title: "Medical Devices Quality",
    desc: "Quality systems for medical device makers and suppliers.",
    icon: FaHeartbeat,
    hot: false,
    standard: STD.iso13485,
  },
  {
    slug: "iso-50001",
    code: "ISO 50001",
    title: "Energy Management",
    desc: "Cut energy costs and improve efficiency across your operations.",
    icon: FaBolt,
    hot: false,
    standard: STD.iso50001,
  },
  {
    slug: "iso-21001",
    code: "ISO 21001",
    title: "Educational Organisations",
    desc: "Management system for schools, colleges and training institutes.",
    icon: FaGraduationCap,
    hot: false,
    standard: STD.iso21001,
  },
  {
    slug: "gmp",
    code: "GMP",
    title: "Good Manufacturing Practice",
    desc: "Quality norms for pharma, food and cosmetics manufacturers.",
    icon: FaIndustry,
    hot: false,
    standard: STD.gmp,
  },
  {
    slug: "us-fda",
    code: "US FDA",
    title: "FDA Certification",
    desc: "FDA registration support to export food, drugs and devices to the USA.",
    icon: FaFlagUsa,
    hot: false,
    standard: STD.usfda,
  },
  {
    slug: "halal",
    code: "Halal",
    title: "Halal Certification",
    desc: "Open doors to Muslim-majority and global export markets.",
    icon: FaMosque,
    hot: false,
    standard: STD.halal,
  },
  {
    slug: "haccp",
    code: "HACCP",
    title: "Hazard Analysis & Control",
    desc: "Identify and control hazards for safe food production.",
    icon: FaMicroscope,
    hot: false,
    standard: STD.haccp,
  },
  {
    slug: "ghp",
    code: "GHP",
    title: "Good Hygiene Practice",
    desc: "Hygiene standards for clean, compliant food handling.",
    icon: FaHandsWash,
    hot: false,
    standard: STD.ghp,
  },
  {
    slug: "cmmi",
    code: "CMMI",
    title: "Capability Maturity Model",
    desc: "Process maturity for IT and software organisations.",
    icon: FaProjectDiagram,
    hot: false,
    standard: STD.cmmi,
  },
  {
    slug: "ce",
    code: "CE",
    title: "CE Certification",
    desc: "CE marking to sell your products in the European market.",
    icon: FaCertificate,
    hot: false,
    standard: STD.ce,
  },
];

// Last row ka beech wala "Other" card (alag se dikhta hai)
export const otherService = {
  slug: "other",
  code: "Other",
  title: "Any other standard",
  desc: "Not listed? Choose it directly in the application form.",
  icon: FaThLarge,
  hot: false,
  standard: OTHER_STANDARD,
};

export const getServiceBySlug = (slug) =>
  [...isoServices, otherService].find((service) => service.slug === slug);