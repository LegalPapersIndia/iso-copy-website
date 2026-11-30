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
  FaThLarge,
} from "react-icons/fa";

// Form ke ISO Standard dropdown ki values (RegistrationForm bhi yahin se lega)
export const isoStandardOptions = [
  "ISO 9001 – Quality Management System",
  "ISO 14001 – Environmental Management System",
  "ISO 45001 – Occupational Health & Safety",
  "ISO 22000 – Food Safety Management System",
  "ISO 27001 – Information Security Management",
  "ISO 13485 – Medical Devices Quality Management",
  "ISO 50001 – Energy Management System",
  "ISO 21001 – Educational Organisations Management",
];

// Home page ke 8 service cards
export const isoServices = [
  {
    slug: "iso-9001",
    code: "ISO 9001",
    title: "Quality Management",
    desc: "Consistent quality, happy customers and tender-ready credibility.",
    icon: FaAward,
    hot: true,
    standard: isoStandardOptions[0],
  },
  {
    slug: "iso-14001",
    code: "ISO 14001",
    title: "Environmental Management",
    desc: "Reduce environmental impact and meet green compliance needs.",
    icon: FaLeaf,
    hot: false,
    standard: isoStandardOptions[1],
  },
  {
    slug: "iso-45001",
    code: "ISO 45001",
    title: "Occupational Health & Safety",
    desc: "Safer workplaces, fewer incidents and better legal compliance.",
    icon: FaHardHat,
    hot: true,
    standard: isoStandardOptions[2],
  },
  {
    slug: "iso-22000",
    code: "ISO 22000",
    title: "Food Safety Management",
    desc: "Food safety systems for manufacturers, processors and caterers.",
    icon: FaUtensils,
    hot: false,
    standard: isoStandardOptions[3],
  },
  {
    slug: "iso-27001",
    code: "ISO 27001",
    title: "Information Security",
    desc: "Protect business data and build trust with IT and corporate clients.",
    icon: FaShieldAlt,
    hot: false,
    standard: isoStandardOptions[4],
  },
  {
    slug: "iso-13485",
    code: "ISO 13485",
    title: "Medical Devices Quality",
    desc: "Quality systems for medical device makers and suppliers.",
    icon: FaHeartbeat,
    hot: false,
    standard: isoStandardOptions[5],
  },
  {
    slug: "iso-50001",
    code: "ISO 50001",
    title: "Energy Management",
    desc: "Cut energy costs and improve efficiency across your operations.",
    icon: FaBolt,
    hot: false,
    standard: isoStandardOptions[6],
  },
  {
    slug: "iso-21001",
    code: "ISO 21001",
    title: "Educational Organisations",
    desc: "Management system for schools, colleges and training institutes.",
    icon: FaGraduationCap,
    hot: false,
    standard: isoStandardOptions[7],
  },
];

// Last row ka beech wala "Other" card (alag se dikhta hai)
export const otherService = {
  slug: "other",
  code: "Other ISO Standard",
  title: "Can't find your standard?",
  desc: "Choose any other ISO standard directly in the application form.",
  icon: FaThLarge,
  hot: false,
  standard: "", // form me dropdown khali rahega, user khud chunega
};

export const getServiceBySlug = (slug) =>
  [...isoServices, otherService].find((service) => service.slug === slug);