import { AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '../../data/companyData';
import { DetailDialog } from './DetailDialog';

export function PrivacyModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <DetailDialog title="Privacy and confidentiality" onClose={onClose}>
          <section>
            <h3 className="font-semibold mb-1">Project inquiries</h3>
            <p className="copy text-[15px]">The form prepares a draft in your browser. You choose whether to send it through your email provider. ALZA receives your details only when you send the email. We use them to evaluate your request and arrange a consultation. We do not sell, rent or share inquiry data with advertisers.</p>
          </section>
          <section>
            <h3 className="font-semibold mb-1">Confidential information</h3>
            <p className="copy text-[15px]">We treat municipal records, internal workflows and business data as confidential. Please keep sensitive records out of your initial inquiry. You can request a non-disclosure agreement before sharing details.</p>
          </section>
          <section>
            <h3 className="font-semibold mb-1">Data protection and handover</h3>
            <p className="copy text-[15px]">We design systems with the Philippine Data Privacy Act (RA 10173) in mind. Unless agreed otherwise, custom software, schemas and migrations belong to the client on handover and acceptance.</p>
          </section>
          <a className="inline-block underline underline-offset-4 text-sm" href={`mailto:${COMPANY_INFO.primaryEmail}`}>{COMPANY_INFO.primaryEmail}</a>
        </DetailDialog>
      )}
    </AnimatePresence>
  );
}
