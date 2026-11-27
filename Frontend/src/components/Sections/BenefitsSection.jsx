// src/components/Sections/BenefitsSection.jsx

export default function ISOBenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-2 md:py-4"
    >
      <div className="w-full">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-900 tracking-tight max-w-4xl mx-auto">
            Learn More About ISO Certification in India
          </h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent-500"></span>
        </div>

        <div className="grid md:grid-cols-2 items-start gap-4 lg:gap-6">

          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "Is ISO certification mandatory?",
                content: (
                  <>
                    <p>ISO certification is generally voluntary, but many organisations choose it because:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-accent-500">
                      <li>Many tenders and government or corporate contracts prefer or require it</li>
                      <li>Customers and partners ask for proof of quality and compliance</li>
                      <li>It builds trust in your products, services and processes</li>
                      <li>Some sectors have specific requirements linked to a particular standard</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "What are the benefits of ISO certification?",
                content: (
                  <>
                    <p>A recognised ISO certificate can help your organisation by:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-accent-500">
                      <li>Improving credibility with customers, partners and investors</li>
                      <li>Opening doors to tenders and larger business opportunities</li>
                      <li>Streamlining processes and reducing errors and wastage</li>
                      <li>Strengthening risk management and compliance</li>
                      <li>Encouraging continual improvement across the organisation</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Which ISO standards can I apply for?",
                content: (
                  <>
                    <p>We support applications for these popular ISO standards:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-accent-500">
                      <li><strong>ISO 9001</strong> – Quality Management System</li>
                      <li><strong>ISO 14001</strong> – Environmental Management System</li>
                      <li><strong>ISO 45001</strong> – Occupational Health &amp; Safety</li>
                      <li><strong>ISO 22000</strong> – Food Safety Management System</li>
                      <li><strong>ISO 27001</strong> – Information Security Management</li>
                      <li><strong>ISO 13485</strong> – Medical Devices Quality Management</li>
                      <li><strong>ISO 50001</strong> – Energy Management System</li>
                      <li><strong>ISO 21001</strong> – Educational Organisations Management</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Who can get ISO certified?",
                content:
                  "Any organisation can apply, whether it is a manufacturer, service provider, trader, startup, MSME, school or large company. The right standard depends on your business activity and what your customers or industry expect.",
              },
              {
                title: "What documents are required for ISO certification?",
                content: (
                  <>
                    <p>Common documents needed include:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-accent-500">
                      <li>PAN Card of the business / owner</li>
                      <li>Business registration proof (GST / Udyam / Incorporation certificate)</li>
                      <li>Proof of business address (rent agreement, electricity bill, etc.)</li>
                      <li>Identity proof of the owner / director / authorised signatory</li>
                      <li>Scope of products or services to be certified</li>
                    </ul>
                  </>
                ),
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-brand-200 hover:shadow-md open:border-brand-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-brand-900 transition-colors group-open:bg-brand-50">
                  {item.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-brand-700 transition-all duration-300 group-open:rotate-45 group-open:bg-accent-500 group-open:text-brand-950">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "Who issues the ISO certificate?",
                content:
                  "ISO develops the standards but does not issue certificates itself. Certificates are issued by independent certification bodies after they assess whether your management system meets the requirements of the chosen standard.",
              },
              {
                title: "Is ISO certification useful for small businesses and service providers?",
                content:
                  "Yes. ISO standards are designed to suit organisations of every size and sector. Small businesses, startups and service providers often use ISO certification to build trust and qualify for bigger opportunities.",
              },
              {
                title: "How long does it take to get ISO certified?",
                content:
                  "The time depends on the ISO standard, the size and complexity of your organisation, and how ready your documentation is. Our team will give you an expected timeline once your standard and scope are confirmed.",
              },
              {
                title: "How long is an ISO certificate valid?",
                content:
                  "An ISO certificate is generally valid for 3 years, with periodic surveillance audits during this period. After that, a recertification audit is needed to continue your certification.",
              },
              {
                title: "Does my certificate cover all my locations?",
                content: (
                  <>
                    <p>An ISO certificate covers the activities and locations included in its scope. If you operate from multiple sites, mention all of them during the application so they can be assessed and added to your certification scope where applicable.</p>
                  </>
                ),
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-brand-200 hover:shadow-md open:border-brand-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-brand-900 transition-colors group-open:bg-brand-50">
                  {item.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-brand-700 transition-all duration-300 group-open:rotate-45 group-open:bg-accent-500 group-open:text-brand-950">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}