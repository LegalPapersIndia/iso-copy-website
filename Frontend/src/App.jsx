

// // src/App.jsx
// import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
// import { useState, useEffect } from 'react';
// import { FaArrowUp } from 'react-icons/fa';

// import TopBar from './components/Header/HeaderTop';
// import Navbar from './components/Header/Navbar';
// import ProcedureSection from './components/Sections/ProcedureSection';
// import BenefitsSection from './components/Sections/BenefitsSection';
// import FaqSection from './components/Sections/FaqSection';
// import MainFooter from './components/Footer/MainFooter';
// import PaymentSummary from './components/Payment/PaymentSummary';
// import DisclaimerPage from './components/Pages/DisclaimerPage';
// import HeroCarousel from './components/Sections/HeroCarousel';
// import ServicesHero from './components/Sections/ServicesHero';
// import ApplyPage from './components/Pages/ApplyPage';
// import ContactPage from './components/Pages/ContactPage';
// import TermsAndConditionsPage from './components/Pages/TermsAndConditionsPage';
// import RefundPolicyPage from './components/Pages/RefundPolicyPage';
// import PrivacyPolicyPage from './components/Pages/PrivacyPolicyPage';
// import ScrollToHash from './components/common/ScrollToHash';
// import GlobalMarquee from './components/common/GlobalMarquee';

// import AdminDashboard from './components/Admin/AdminDashboard';
// import AdminLogin from './components/Admin/AdminLogin';
// import DocumentsRequiredSection from './components/Sections/DocumentsRequiredSection';
// import ISOAboutUsPage from './components/Pages/About';
// import ISOTrainingWebinarSection from './components/Sections/Training';

// function ScrollToTop() {
//   const { pathname } = useLocation();
//   useEffect(() => {
//     window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
//   }, [pathname]);
//   return null;
// }

// function ProtectedRoute({ children }) {
//   const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
//   if (!isLoggedIn) {
//     return <Navigate to="/admin" replace />;
//   }
//   return children;
// }

// function BackToTop() {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const toggleVisibility = () => setVisible(window.scrollY > 400);
//     window.addEventListener('scroll', toggleVisibility);
//     return () => window.removeEventListener('scroll', toggleVisibility);
//   }, []);

//   if (!visible) return null;

//   return (
//     <button
//       onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//       aria-label="Back to top"
//       className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 text-white shadow-lg ring-1 ring-white/10 transition-all duration-300 hover:bg-accent-500 hover:text-brand-950 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-accent-400"
//     >
//       <FaArrowUp size={16} />
//     </button>
//   );
// }

// function AppContent() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const isHome = location.pathname === '/';
//   const isApply = location.pathname === '/apply';

//   // Smooth scroll to section. Agar home par nahi ho to pehle home par le jao.
//   const handleScroll = (e, target) => {
//     if (!target.startsWith('#')) return;
//     e.preventDefault();

//     const element = document.querySelector(target);
//     if (element) {
//       const headerOffset = 140;
//       const y = element.getBoundingClientRect().top + window.scrollY - headerOffset;
//       window.scrollTo({ top: y, behavior: 'smooth' });
//     } else if (!isHome) {
//       navigate(`/${target}`);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col bg-slate-50">

//       <TopBar handleScroll={handleScroll} />

//       {/* Navbar - Only on Home */}
//       {isHome && (
//         <Navbar
//           navItems={[
//             { label: "ISO CERTIFICATION", to: "#services" },
//             { label: "RENEWAL", to: "/apply?type=renewal" },
//             { label: "ABOUT US", to: "/about" },
//             { label: "PROCEDURE", to: "#procedure" },
//             { label: "TRAINING & Webinar", to: "#training" },
//             { label: "DOCUMENTS", to: "#documents" },
//             { label: "BENEFITS", to: "#benefits" },
//             { label: "FAQ'S", to: "#faq" },
//           ]}
//           handleScroll={handleScroll}
//         />
//       )}

//       {/* Private Consultancy Marquee - Only on Home */}
//       {isHome && <GlobalMarquee />}

//       {/* Home: Services cards | Apply: koi hero nahi | Baaki pages: purana carousel */}
//       {isHome && <ServicesHero />}
//       {!isHome && !isApply && <HeroCarousel />}

//       <ScrollToTop />
//       <ScrollToHash />

//       <main className="grow">
//         <Routes>

//           {/* Home Page - ab form nahi, sirf sections */}
//           <Route
//             path="/"
//             element={
//               <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-12 pb-10 md:pt-16 md:pb-14">
//                 <div className="mx-auto max-w-screen-2xl space-y-16 md:space-y-24">
//                   <ProcedureSection />
//                   <DocumentsRequiredSection id="documents" />
//                   <ISOTrainingWebinarSection />
//                   <BenefitsSection />
//                   <FaqSection />
//                 </div>
//               </div>
//             }
//           />

//           {/* Application form page (naya) */}
//           <Route path="/apply" element={<ApplyPage />} />

//           {/* Other Routes */}
//           <Route path="/payment-summary" element={<PaymentSummary />} />
//           <Route path="/admin" element={<AdminLogin />} />
//           <Route
//             path="/admin/dashboard"
//             element={
//               <ProtectedRoute>
//                 <AdminDashboard />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="/refund-policy" element={<RefundPolicyPage />} />
//           <Route path="/contact" element={<ContactPage />} />
//           <Route path="/about" element={<ISOAboutUsPage />} />
//           <Route path="/term-condition" element={<TermsAndConditionsPage />} />
//           <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
//           <Route path="/disclaimer" element={<DisclaimerPage />} />

//           {/* 404 */}
//           <Route
//             path="*"
//             element={
//               <div className="min-h-[60vh] flex items-center justify-center px-4">
//                 <h1 className="text-3xl md:text-5xl font-extrabold text-brand-900 text-center tracking-tight">
//                   404 — Page Not Found
//                 </h1>
//               </div>
//             }
//           />

//         </Routes>
//       </main>

//       <MainFooter />
//       <BackToTop />
//     </div>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <AppContent />
//     </Router>
//   );
// }

// export default App;


// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

import TopBar from './components/Header/HeaderTop';
import Navbar from './components/Header/Navbar';
import ProcedureSection from './components/Sections/ProcedureSection';
import BenefitsSection from './components/Sections/BenefitsSection';
import FaqSection from './components/Sections/FaqSection';
import MainFooter from './components/Footer/MainFooter';
import PaymentSummary from './components/Payment/PaymentSummary';
import DisclaimerPage from './components/Pages/DisclaimerPage';
import HeroCarousel from './components/Sections/HeroCarousel';
import ServicesHero from './components/Sections/ServicesHero';
import ApplyPage from './components/Pages/ApplyPage';
import StandardPage from './components/Pages/StandardPage';
import ContactPage from './components/Pages/ContactPage';
import TermsAndConditionsPage from './components/Pages/TermsAndConditionsPage';
import RefundPolicyPage from './components/Pages/RefundPolicyPage';
import PrivacyPolicyPage from './components/Pages/PrivacyPolicyPage';
import ScrollToHash from './components/common/ScrollToHash';
import GlobalMarquee from './components/common/GlobalMarquee';

import AdminDashboard from './components/Admin/AdminDashboard';
import AdminLogin from './components/Admin/AdminLogin';
import DocumentsRequiredSection from './components/Sections/DocumentsRequiredSection';
import ISOAboutUsPage from './components/Pages/About';
import ISOTrainingWebinarSection from './components/Sections/Training';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children }) {
  const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
  if (!isLoggedIn) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 text-white shadow-lg ring-1 ring-white/10 transition-all duration-300 hover:bg-accent-500 hover:text-brand-950 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-accent-400"
    >
      <FaArrowUp size={16} />
    </button>
  );
}

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isApply = location.pathname === '/apply';
  const isStandard = location.pathname.startsWith('/standards/');

  // Navbar home par aur standard pages par dikhta hai
  const showNavbar = isHome || isStandard;

  // Smooth scroll to section. Agar home par nahi ho to pehle home par le jao.
  const handleScroll = (e, target) => {
    if (!target.startsWith('#')) return;
    e.preventDefault();

    const element = document.querySelector(target);
    if (element) {
      const headerOffset = 140;
      const y = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else if (!isHome) {
      navigate(`/${target}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      <TopBar handleScroll={handleScroll} />

      {/* Navbar - Home aur Standard pages par */}
      {showNavbar && (
        <Navbar
          navItems={[
            { label: "ISO CERTIFICATION", to: "#services" },
            { label: "RENEWAL", to: "/apply?type=renewal" },
            { label: "ABOUT US", to: "/about" },
            { label: "PROCEDURE", to: "#procedure" },
            { label: "TRAINING & Webinar", to: "#training" },
            { label: "DOCUMENTS", to: "#documents" },
            { label: "BENEFITS", to: "#benefits" },
            { label: "FAQ'S", to: "#faq" },
          ]}
          handleScroll={handleScroll}
        />
      )}

      {/* Private Consultancy Marquee - Only on Home */}
      {isHome && <GlobalMarquee />}

      {/* Home: Services cards | Apply aur Standard pages: koi hero nahi | Baaki pages: purana carousel */}
      {isHome && <ServicesHero />}
      {!isHome && !isApply && !isStandard && <HeroCarousel />}

      <ScrollToTop />
      <ScrollToHash />

      <main className="grow">
        <Routes>

          {/* Home Page - sirf sections, form nahi */}
          <Route
            path="/"
            element={
              <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-12 pb-10 md:pt-16 md:pb-14">
                <div className="mx-auto max-w-screen-2xl space-y-16 md:space-y-24">
                  <ProcedureSection />
                  <DocumentsRequiredSection id="documents" />
                  <ISOTrainingWebinarSection />
                  <BenefitsSection />
                  <FaqSection />
                </div>
              </div>
            }
          />

          {/* Application form page */}
          <Route path="/apply" element={<ApplyPage />} />

          {/* Har standard ka detail page, jaise /standards/iso-9001 */}
          <Route path="/standards/:slug" element={<StandardPage />} />

          {/* Other Routes */}
          <Route path="/payment-summary" element={<PaymentSummary />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<ISOAboutUsPage />} />
          <Route path="/term-condition" element={<TermsAndConditionsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-[60vh] flex items-center justify-center px-4">
                <h1 className="text-3xl md:text-5xl font-extrabold text-brand-900 text-center tracking-tight">
                  404 — Page Not Found
                </h1>
              </div>
            }
          />

        </Routes>
      </main>

      <MainFooter />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;