// src/components/Pages/DisclaimerPage.jsx

export default function ISODisclaimerPage() {
  return (
    <div>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 max-w-5xl">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200">

          {/* Header */}
          <div className="bg-brand-900 text-white py-8 md:py-10 px-6 md:px-10 text-center">
            <span className="mx-auto mb-4 block h-1 w-12 rounded-full bg-accent-400"></span>
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Disclaimer Policy
            </h1>
            <p className="text-base md:text-lg text-slate-300">
              Important Information Regarding Our ISO Consultancy Services
            </p>
          </div>

          {/* Content */}
          <div className="p-6 md:p-10 lg:p-12 text-slate-700 leading-relaxed">

            {/* Consultancy Notice */}
            <p className="text-base md:text-lg mb-6">
              <strong className="text-accent-700">
                The fees charged on this website are purely consultancy fees
                for professional assistance and guidance related to ISO
                certification and compliance.
              </strong>
            </p>

            {/* Main Legal Notice */}
            <div className="bg-brand-50 border-l-4 border-accent-500 p-4 rounded-r-lg mb-8">
              <p className="font-semibold text-brand-900 text-base md:text-lg">
                This website is a privately owned portal and is not affiliated
                with the International Organization for Standardization (ISO),
                any certification body, accreditation body or Government department.
              </p>
            </div>

            <div className="space-y-6">

              <p>
                This website is owned and operated by a private consultancy
                firm providing professional services related to ISO certification
                and compliance. We do not represent or claim any official 
                association with the International Organization for Standardization (ISO), 
                the Bureau of Indian Standards (BIS), the National Accreditation Board 
                for Certification Bodies (NABCB), or any Government authority.
              </p>

              <p>
                This is <strong>not an official Government or ISO website</strong>.
                The forms available on this portal are designed only to collect
                basic information from individuals or businesses interested in
                ISO certification services so that our consultants can provide
                appropriate guidance and assistance.
              </p>

              <p>
                Our consultancy services include assistance with the following
                ISO-related services:
              </p>

              <ul className="list-disc pl-6 space-y-2 marker:text-accent-500">
                <li>ISO 9001 – Quality Management System</li>
                <li>ISO 14001 – Environmental Management System</li>
                <li>ISO 45001 – Occupational Health &amp; Safety</li>
                <li>ISO 22000 – Food Safety Management System</li>
                <li>ISO 27001 – Information Security Management</li>
                <li>ISO 13485 – Medical Devices Quality Management</li>
                <li>ISO 50001 – Energy Management System</li>
                <li>ISO 21001 – Educational Organisations Management</li>
                <li>Application filing, documentation and audit support</li>
              </ul>

              <p>
                Certificates are issued only by independent certification bodies after
                their own assessment and audit. We do not guarantee the grant of any
                certificate, and the final decision rests solely with the certification body.
              </p>

              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm md:text-base text-slate-600">
                  All payments made through this portal are strictly for
                  consultancy and professional assistance services. These
                  charges do not include fees of the certification body,
                  such as audit and certification charges, which are payable
                  separately as applicable.
                </p>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}