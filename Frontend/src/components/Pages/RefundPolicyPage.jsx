// src/components/Pages/RefundPolicyPage.jsx

export default function RefundPolicyPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">

        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-900 tracking-tight mb-4">
            Refund Policy
          </h1>
          <span className="mx-auto mb-5 block h-1 w-16 rounded-full bg-accent-500"></span>
          <p className="text-sm md:text-base text-slate-500">
            Last Updated: November 23, 2026
          </p>
        </div>

        {/* Summary Banner */}
        <div className="bg-accent-50 border border-accent-200 border-l-4 border-l-accent-500 p-6 md:p-8 rounded-xl mb-10 text-slate-800">
          <p className="text-base md:text-lg font-bold text-brand-900 mb-2">
            Quick Summary
          </p>

          <p className="leading-relaxed mb-4">
            We offer a fair and transparent refund policy for our consultancy services related to 
            <strong> ISO certification and compliance support</strong>.
            Refunds are processed only if we are unable to deliver the committed service due to our fault.
          </p>

          <p className="leading-relaxed">
            Our grievance team aims to review refund requests and resolve them within 
            <strong> 7 working days</strong>.
          </p>
        </div>

        {/* Main Policy */}
        <div className="space-y-6 md:space-y-8">

          {/* Refund Commitment */}
          <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-slate-200">
            <h2 className="text-xl md:text-2xl font-bold text-brand-900 mb-4">
              Refund Commitment
            </h2>

            <p className="text-slate-700 leading-relaxed mb-4">
              You can easily reach us with your grievance. Our refund department will assess the matter and if it finds
              non-catering of services on our part, we will gladly refund your payment within 
              <strong> 7 working days</strong> from the date of refund request.
            </p>

            <p className="text-slate-700 leading-relaxed">
              We follow a <strong>money-back guarantee policy</strong> if we are unable to deliver the 
              consultancy service for your ISO application as committed by us.
            </p>
          </section>

          {/* Important Notes */}
          <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-slate-200">
            <h2 className="text-xl md:text-2xl font-bold text-brand-900 mb-5">
              Important Notes
            </h2>

            <ul className="space-y-4 text-slate-700">

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"></span>
                <span>
                  <strong>No refund shall be issued</strong> if you have already availed any complimentary
                  service or discount offer attached to the paid service.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"></span>
                <span>
                  <strong>INR 300 administrative charges</strong> will be deducted if the application cannot
                  be processed due to non-submission of required documents, non-cooperation, or failure to
                  follow the certification body's requirements.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"></span>
                <span>
                  <strong>No refund</strong> shall be issued if our consultancy work has been completed as committed
                  but the audit, certificate issuance or approval is delayed, or decided by the
                  certification body.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"></span>
                <span>
                  Any <strong>certification body, audit or other third-party fees</strong> already paid during the
                  processing of your ISO application will be deducted from the refund amount.
                </span>
              </li>

            </ul>
          </section>

          {/* Refund Request */}
          <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-slate-200">
            <h2 className="text-xl md:text-2xl font-bold text-brand-900 mb-4">
              How to Request a Refund
            </h2>

            <p className="text-slate-700 leading-relaxed mb-4">
              If you believe you are eligible for a refund:
            </p>

            <ol className="list-decimal pl-6 space-y-3 text-slate-700 marker:font-semibold marker:text-accent-700">
              <li>
                Contact us via email at <strong className="break-all">info@isoindia-certification.org</strong> or call 
                <strong> +91-9211037448</strong>.
              </li>

              <li>
                Provide your order/reference number, payment date, and the reason for the refund request.
              </li>

              <li>
                Our team will review your request within <strong>2–3 working days</strong>.
              </li>

              <li>
                If approved, the refund will be processed to your original payment method within 
                <strong> 7 working days</strong>.
              </li>
            </ol>
          </section>

          {/* Final Note */}
          <section className="bg-brand-50 rounded-xl p-6 md:p-8 text-center border border-brand-100">
            <p className="text-base md:text-lg text-brand-900 font-medium">
              We value your trust and are committed to providing transparent and reliable 
              consultancy services for ISO certification and compliance.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}