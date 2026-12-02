

// // src/components/Header/Navbar.jsx
// import { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaFire } from "react-icons/fa";
// import { isoServices, otherService } from "../../data/isoServices";

// // Dropdown ke har item ka link.
// // Jab har standard ka alag page ban jaye, to sirf yahan ye ek line badalni hai.
// const standardLink = (slug) => `/apply?service=${slug}`;

// // "ISO STANDARDS" item is nav item ke baad aayega
// const INSERT_AFTER = "#services";

// // Dropdown ke do columns
// const isoStandards = isoServices.filter((s) => s.slug.startsWith("iso-"));
// const otherCertifications = [
//   ...isoServices.filter((s) => !s.slug.startsWith("iso-")),
//   otherService,
// ];

// /* ---------- Dropdown ka ek item ---------- */
// function StandardLink({ service, onClick }) {
//   const Icon = service.icon;

//   return (
//     <Link
//       to={standardLink(service.slug)}
//       onClick={onClick}
//       className="group/item flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-brand-50"
//     >
//       <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors group-hover/item:bg-brand-900 group-hover/item:text-accent-400">
//         <Icon size={16} />
//       </span>

//       <span className="min-w-0 flex-1">
//         <span className="flex items-center gap-1.5 text-sm font-bold text-brand-900">
//           {service.code}
//           {service.hot && (
//             <span className="inline-flex items-center gap-0.5 rounded-full bg-accent-500 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-brand-950">
//               <FaFire size={7} />
//               Hot
//             </span>
//           )}
//         </span>
//         <span className="block truncate text-xs text-slate-500">
//           {service.title}
//         </span>
//       </span>
//     </Link>
//   );
// }

// /* ---------- Desktop: hover / click par khulne wala 2-column dropdown ---------- */
// function StandardsDropdown({ triggerClass }) {
//   const [open, setOpen] = useState(false);
//   const wrapRef = useRef(null);

//   // Bahar click ya Escape dabane par band
//   useEffect(() => {
//     if (!open) return;

//     const onDown = (e) => {
//       if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
//     };
//     const onKey = (e) => e.key === "Escape" && setOpen(false);

//     document.addEventListener("mousedown", onDown);
//     document.addEventListener("keydown", onKey);
//     return () => {
//       document.removeEventListener("mousedown", onDown);
//       document.removeEventListener("keydown", onKey);
//     };
//   }, [open]);

//   return (
//     <div
//       ref={wrapRef}
//       className="relative"
//       // Sirf mouse se hover par khule; touch me click se khulega
//       onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
//       onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
//     >
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-haspopup="true"
//         aria-expanded={open}
//         className={`${triggerClass} flex items-center gap-1.5 ${
//           open ? "text-white after:scale-x-100" : ""
//         }`}
//       >
//         ISO STANDARDS
//         <FaChevronDown
//           size={9}
//           className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
//         />
//       </button>

//       {open && (
//         <div className="absolute left-0 top-full z-50 w-[620px] max-w-[92vw] rounded-b-xl border-t-2 border-accent-400 bg-white shadow-2xl ring-1 ring-slate-900/10">
//           <div className="grid grid-cols-2 divide-x divide-slate-100 p-3">
//             {/* Column 1 */}
//             <div className="pr-2">
//               <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-widest text-accent-700">
//                 ISO Standards
//               </p>
//               {isoStandards.map((service) => (
//                 <StandardLink
//                   key={service.slug}
//                   service={service}
//                   onClick={() => setOpen(false)}
//                 />
//               ))}
//             </div>

//             {/* Column 2 */}
//             <div className="pl-2">
//               <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-widest text-accent-700">
//                 Other Certifications
//               </p>
//               {otherCertifications.map((service) => (
//                 <StandardLink
//                   key={service.slug}
//                   service={service}
//                   onClick={() => setOpen(false)}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ---------- Navbar ---------- */
// export default function Navbar({ navItems, handleScroll }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const [mobileStdOpen, setMobileStdOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);
//   const closeMenu = () => {
//     setIsOpen(false);
//     setMobileStdOpen(false);
//   };

//   // "ISO CERTIFICATION" ke baad "ISO STANDARDS" dropdown item jodo
//   const items = [];
//   navItems.forEach((item) => {
//     items.push(item);
//     if (item.to === INSERT_AFTER) {
//       items.push({ label: "ISO STANDARDS", dropdown: true });
//     }
//   });

//   const desktopLinkClass = `relative px-2.5 xl:px-4 py-4 text-[12px] xl:text-[13px] 2xl:text-sm font-semibold tracking-wide text-slate-200 hover:text-white transition-colors
//                            after:absolute after:inset-x-2.5 xl:after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-accent-400
//                            after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300`;

//   return (
//     <nav className="bg-brand-900 shadow-lg sticky top-0 z-50">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between">

//           {/* Hamburger button - Mobile / Tablet */}
//           <button
//             className="lg:hidden flex items-center gap-2 py-3 text-white focus:outline-none"
//             onClick={toggleMenu}
//             aria-label="Toggle menu"
//             aria-expanded={isOpen}
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//               />
//             </svg>
//             <span className="text-sm font-semibold tracking-wide">Menu</span>
//           </button>

//           {/* Desktop Navigation (10 items, isliye lg se upar hi dikhta hai) */}
//           <div className="hidden lg:flex flex-wrap justify-center items-center w-full">
//             {items.map((item) =>
//               item.dropdown ? (
//                 <StandardsDropdown
//                   key={item.label}
//                   triggerClass={desktopLinkClass}
//                 />
//               ) : (
//                 <Link
//                   key={item.label}
//                   to={item.to}
//                   onClick={(e) => {
//                     handleScroll(e, item.to);
//                     closeMenu();
//                   }}
//                   className={desktopLinkClass}
//                 >
//                   {item.label}
//                 </Link>
//               )
//             )}
//           </div>

//           {/* Mobile / Tablet Menu */}
//           {isOpen && (
//             <div className="absolute top-full left-0 right-0 lg:hidden bg-brand-800 border-t border-brand-700 shadow-xl z-40 max-h-[70vh] overflow-y-auto">
//               <div className="flex flex-col py-2">
//                 {items.map((item) =>
//                   item.dropdown ? (
//                     <div key={item.label}>
//                       {/* Accordion button */}
//                       <button
//                         type="button"
//                         onClick={() => setMobileStdOpen((o) => !o)}
//                         aria-expanded={mobileStdOpen}
//                         className="flex w-full items-center justify-between px-6 py-3.5 text-left text-sm font-semibold tracking-wide text-slate-200 hover:text-white hover:bg-brand-700 border-l-4 border-transparent hover:border-accent-400 transition-colors"
//                       >
//                         {item.label}
//                         <FaChevronDown
//                           size={11}
//                           className={`transition-transform duration-300 ${
//                             mobileStdOpen ? "rotate-180" : ""
//                           }`}
//                         />
//                       </button>

//                       {mobileStdOpen && (
//                         <div className="bg-brand-900/60 px-4 py-2">
//                           {[
//                             { heading: "ISO Standards", list: isoStandards },
//                             { heading: "Other Certifications", list: otherCertifications },
//                           ].map((group) => (
//                             <div key={group.heading} className="py-1">
//                               <p className="px-2 pb-1 pt-2 text-[11px] font-bold uppercase tracking-widest text-accent-400">
//                                 {group.heading}
//                               </p>
//                               {group.list.map((service) => (
//                                 <Link
//                                   key={service.slug}
//                                   to={standardLink(service.slug)}
//                                   onClick={closeMenu}
//                                   className="flex items-baseline gap-2 rounded-md px-2 py-2 text-sm text-slate-200 hover:bg-brand-700 hover:text-white transition-colors"
//                                 >
//                                   <span className="font-bold">{service.code}</span>
//                                   <span className="truncate text-xs text-slate-400">
//                                     {service.title}
//                                   </span>
//                                   {service.hot && (
//                                     <FaFire size={10} className="shrink-0 text-accent-400" />
//                                   )}
//                                 </Link>
//                               ))}
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <Link
//                       key={item.label}
//                       to={item.to}
//                       onClick={(e) => {
//                         handleScroll(e, item.to);
//                         closeMenu();
//                       }}
//                       className="px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-200 hover:text-white hover:bg-brand-700 border-l-4 border-transparent hover:border-accent-400 transition-colors"
//                     >
//                       {item.label}
//                     </Link>
//                   )
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }




// src/components/Header/Navbar.jsx
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaFire } from "react-icons/fa";
import { isoServices, otherService } from "../../data/isoServices";
import { getStandardPath } from "../../data/standardsContent";

// "ISO STANDARDS" item is nav item ke baad aayega
const INSERT_AFTER = "#services";

// Dropdown ke do columns
const isoStandards = isoServices.filter((s) => s.slug.startsWith("iso-"));
const otherCertifications = [
  ...isoServices.filter((s) => !s.slug.startsWith("iso-")),
  otherService,
];

/* ---------- Dropdown ka ek item ---------- */
function StandardLink({ service, onClick }) {
  const Icon = service.icon;

  return (
    <Link
      to={getStandardPath(service.slug)}
      onClick={onClick}
      className="group/item flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-brand-50"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors group-hover/item:bg-brand-900 group-hover/item:text-accent-400">
        <Icon size={16} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm font-bold text-brand-900">
          {service.code}
          {service.hot && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-accent-500 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-brand-950">
              <FaFire size={7} />
              Hot
            </span>
          )}
        </span>
        <span className="block truncate text-xs text-slate-500">
          {service.title}
        </span>
      </span>
    </Link>
  );
}

/* ---------- Desktop: hover / click par khulne wala 2-column dropdown ---------- */
function StandardsDropdown({ triggerClass }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // Bahar click ya Escape dabane par band
  useEffect(() => {
    if (!open) return;

    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      // Sirf mouse se hover par khule; touch me click se khulega
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`${triggerClass} flex items-center gap-1.5 ${
          open ? "text-white after:scale-x-100" : ""
        }`}
      >
        ISO STANDARDS
        <FaChevronDown
          size={9}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 w-[620px] max-w-[92vw] rounded-b-xl border-t-2 border-accent-400 bg-white shadow-2xl ring-1 ring-slate-900/10">
          <div className="grid grid-cols-2 divide-x divide-slate-100 p-3">
            {/* Column 1 */}
            <div className="pr-2">
              <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-widest text-accent-700">
                ISO Standards
              </p>
              {isoStandards.map((service) => (
                <StandardLink
                  key={service.slug}
                  service={service}
                  onClick={() => setOpen(false)}
                />
              ))}
            </div>

            {/* Column 2 */}
            <div className="pl-2">
              <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-widest text-accent-700">
                Other Certifications
              </p>
              {otherCertifications.map((service) => (
                <StandardLink
                  key={service.slug}
                  service={service}
                  onClick={() => setOpen(false)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Navbar ---------- */
export default function Navbar({ navItems, handleScroll }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileStdOpen, setMobileStdOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => {
    setIsOpen(false);
    setMobileStdOpen(false);
  };

  // "ISO CERTIFICATION" ke baad "ISO STANDARDS" dropdown item jodo
  const items = [];
  navItems.forEach((item) => {
    items.push(item);
    if (item.to === INSERT_AFTER) {
      items.push({ label: "ISO STANDARDS", dropdown: true });
    }
  });

  const desktopLinkClass = `relative px-2.5 xl:px-4 py-4 text-[12px] xl:text-[13px] 2xl:text-sm font-semibold tracking-wide text-slate-200 hover:text-white transition-colors
                           after:absolute after:inset-x-2.5 xl:after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-accent-400
                           after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300`;

  return (
    <nav className="bg-brand-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Hamburger button - Mobile / Tablet */}
          <button
            className="lg:hidden flex items-center gap-2 py-3 text-white focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
            <span className="text-sm font-semibold tracking-wide">Menu</span>
          </button>

          {/* Desktop Navigation (10 items, isliye lg se upar hi dikhta hai) */}
          <div className="hidden lg:flex flex-wrap justify-center items-center w-full">
            {items.map((item) =>
              item.dropdown ? (
                <StandardsDropdown
                  key={item.label}
                  triggerClass={desktopLinkClass}
                />
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => {
                    handleScroll(e, item.to);
                    closeMenu();
                  }}
                  className={desktopLinkClass}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Mobile / Tablet Menu */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 lg:hidden bg-brand-800 border-t border-brand-700 shadow-xl z-40 max-h-[70vh] overflow-y-auto">
              <div className="flex flex-col py-2">
                {items.map((item) =>
                  item.dropdown ? (
                    <div key={item.label}>
                      {/* Accordion button */}
                      <button
                        type="button"
                        onClick={() => setMobileStdOpen((o) => !o)}
                        aria-expanded={mobileStdOpen}
                        className="flex w-full items-center justify-between px-6 py-3.5 text-left text-sm font-semibold tracking-wide text-slate-200 hover:text-white hover:bg-brand-700 border-l-4 border-transparent hover:border-accent-400 transition-colors"
                      >
                        {item.label}
                        <FaChevronDown
                          size={11}
                          className={`transition-transform duration-300 ${
                            mobileStdOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {mobileStdOpen && (
                        <div className="bg-brand-900/60 px-4 py-2">
                          {[
                            { heading: "ISO Standards", list: isoStandards },
                            { heading: "Other Certifications", list: otherCertifications },
                          ].map((group) => (
                            <div key={group.heading} className="py-1">
                              <p className="px-2 pb-1 pt-2 text-[11px] font-bold uppercase tracking-widest text-accent-400">
                                {group.heading}
                              </p>
                              {group.list.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={getStandardPath(service.slug)}
                                  onClick={closeMenu}
                                  className="flex items-baseline gap-2 rounded-md px-2 py-2 text-sm text-slate-200 hover:bg-brand-700 hover:text-white transition-colors"
                                >
                                  <span className="font-bold">{service.code}</span>
                                  <span className="truncate text-xs text-slate-400">
                                    {service.title}
                                  </span>
                                  {service.hot && (
                                    <FaFire size={10} className="shrink-0 text-accent-400" />
                                  )}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={(e) => {
                        handleScroll(e, item.to);
                        closeMenu();
                      }}
                      className="px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-200 hover:text-white hover:bg-brand-700 border-l-4 border-transparent hover:border-accent-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}