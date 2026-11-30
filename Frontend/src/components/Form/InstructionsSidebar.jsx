// src/components/Form/InstructionsSidebar.jsx
import { FaInfoCircle } from 'react-icons/fa';

export default function InstructionsSidebar() {
  return (
    <aside className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden lg:sticky lg:top-20">
      <div className="bg-brand-50 border-b border-brand-100 px-6 py-5 md:px-8">
        <h2 className="text-xl md:text-2xl font-bold text-brand-900">
          Important Instructions
        </h2>
      </div>

      <div className="p-6 md:p-8">
        <ol className="steps-list space-y-5 text-sm text-slate-700 leading-relaxed">
          <li>
            <strong className="text-slate-900">Application Type :</strong> Select the type of application you are applying for — 
            <strong className="text-slate-900"> New Certification</strong> or <strong className="text-slate-900">Renewal</strong>.
          </li>

          <li>
            <strong className="text-slate-900">ISO Standard :</strong> Choose the ISO standard you want to get certified for 
            (ISO 9001, 14001, 45001, 22000, 27001, 13485, 50001 or 21001). If you need more than one, 
            select the main standard and mention the others in your message to us.
          </li>

          <li>
            <strong className="text-slate-900">Applicant Name :</strong> Enter the full name of the applicant or 
            authorised signatory who is applying on behalf of the organisation.
          </li>

          <li>
            <strong className="text-slate-900">Entity Name & PAN Number :</strong> Enter the legal name of the organisation / 
            business exactly as it appears on your PAN Card and registration documents. PAN is optional at this stage.
          </li>

          <li>
            <strong className="text-slate-900">Email Id :</strong> Provide a valid and active email address of the applicant / 
            authorised signatory. All updates, document requests and certificate communication will be sent here.
          </li>

          <li>
            <strong className="text-slate-900">Mobile Number :</strong> Enter a correct 10-digit mobile number. 
            Our team will use it to contact you and share important updates.
          </li>

          <li>
            <strong className="text-slate-900">Nature of Business :</strong> Choose the appropriate nature of your business 
            (Manufacturer, Trader, Service Provider, Exporter, Contractor, etc.). This helps us decide the correct scope for your certificate.
          </li>

          <li>
            <strong className="text-slate-900">Type of Organization :</strong> Select the constitution of your organisation 
            (Proprietorship, Partnership Firm, LLP, Private Limited Company, OPC, etc.).
          </li>

          <li>
            <strong className="text-slate-900">Address of Business :</strong> Fill in the complete and accurate address 
            of your business, including city, district, state and PIN code. This address may appear on your ISO certificate.
          </li>
        </ol>

        {/* <div className="mt-8 flex gap-3 rounded-lg border border-accent-100 bg-accent-50 p-4 text-xs sm:text-sm text-accent-700">
          <FaInfoCircle className="mt-0.5 shrink-0 text-accent-600" />
          <div>
            <p>
              Note: This is a private consultancy assisted form — not the website of ISO or any certification body. 
              The fees charged on this portal are consultancy charges and not government or certification body fees.
            </p>
            <p className="mt-3">
              Ensure all information entered matches exactly with your PAN, registration proofs 
              and other official documents to avoid delay in your ISO certification process.
            </p>
          </div>
        </div> */}
      </div>
    </aside>
  );
}