// src/components/Sections/FaqSection.jsx

export default function ISOFAQSection() {
  return (
    <section
      id="faq"
      className="py-2 md:py-4"
    >
      <div className="w-full">
        
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-900 tracking-tight max-w-4xl mx-auto">
            ISO Certification – Frequently Asked Questions
          </h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
        </div>

        <div className="grid md:grid-cols-2 items-start gap-4 lg:gap-6">
          
          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "What is ISO certification?",
                content:
                  "ISO certification confirms that your organisation's management system meets the requirements of an international ISO standard. It is awarded by an independent certification body after a documented assessment and audit.",
              },
              {
                title: "How do I choose the right ISO standard?",
                content: (
                  <>
                    <p>The right standard depends on what you want to demonstrate:</p>
                    <ul className="list-disc pl-6 mt-2 space-y-1 marker:text-accent-500">
                      <li><b>ISO 9001</b> – Consistent quality of products and services</li>
                      <li><b>ISO 14001</b> – Environmental responsibility</li>
                      <li><b>ISO 45001</b> – Workplace health and safety</li>
                      <li><b>ISO 22000</b> – Food safety</li>
                      <li><b>ISO 27001</b> – Information security</li>
                      <li><b>ISO 13485 / 50001 / 21001</b> – Medical devices, energy and education respectively</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Is an audit required for ISO certification?",
                content:
                  "Yes. Certification is granted only after an audit by a certification body to check that your management system meets the standard. The audit may be done remotely or on-site depending on the standard, your organisation and the certification body's requirements.",
              },
              {
                title: "What is a surveillance audit?",
                content:
                  "A surveillance audit is a periodic check, usually once a year during the certificate's validity, to confirm that your organisation continues to follow the standard. A full recertification audit is carried out at the end of the certificate cycle.",
              },
              {
                title: "Can a small business or startup get ISO certified?",
                content:
                  "Yes. ISO standards are meant for organisations of every size and sector. The effort and documentation needed are generally in proportion to the size and complexity of the business.",
              },
              {
                title: "Can I apply for more than one ISO standard together?",
                content:
                  "Yes. Many organisations get certified for multiple standards, such as ISO 9001, 14001 and 45001, together. Select the standards you need and our team will guide you on the best way to proceed.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-brand-200 hover:shadow-md open:border-brand-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-brand-900 transition-colors group-open:bg-brand-50">
                  {faq.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-brand-700 transition-all duration-300 group-open:rotate-45 group-open:bg-accent-500 group-open:text-brand-950">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {faq.content}
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "What documents are required for ISO certification?",
                content: (
                  <>
                    <p>Commonly required documents include:</p>
                    <ul className="list-disc pl-6 mt-2 space-y-1 marker:text-accent-500">
                      <li>PAN Card of the business / owner</li>
                      <li>Business registration proof (GST / Udyam / Incorporation)</li>
                      <li>Proof of business address</li>
                      <li>Identity proof of the owner / director / authorised signatory</li>
                      <li>Scope of products or services to be certified</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Are the portal fees the same as certification fees?",
                content:
                  "No. Portal fees are our consultancy charges for guidance and application support. Fees of the certification body, such as audit and certification charges, are separate and payable as applicable.",
              },
              {
                title: "What if I do not maintain my ISO certification?",
                content:
                  "If surveillance audits are missed or the management system no longer meets the standard, the certification body can suspend or withdraw the certificate. Regular follow-up of your processes helps you stay compliant.",
              },
              {
                title: "Can I use the ISO logo on my products?",
                content:
                  "ISO certification applies to your management system, not to individual products. You should not use the ISO name or logo in a way that suggests your product itself is ISO certified. Use the certification body's mark only as per its usage rules.",
              },
              {
                title: "Can I change my company name or scope later?",
                content:
                  "Yes. Changes such as company name, address or scope can be requested through the certification body, which may update your certificate after reviewing the change.",
              },
              {
                title: "Is every ISO certificate recognised internationally?",
                content:
                  "Recognition depends on the certification body that issues the certificate and its accreditation. If you need international acceptance, mention it in your application so we can guide you accordingly.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-brand-200 hover:shadow-md open:border-brand-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-brand-900 transition-colors group-open:bg-brand-50">
                  {faq.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-brand-700 transition-all duration-300 group-open:rotate-45 group-open:bg-accent-500 group-open:text-brand-950">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {faq.content}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}