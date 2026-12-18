import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { ServiceItem } from '../../types';
import { DetailDialog, DetailList } from './DetailDialog';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: () => void;
}

export function ServiceModal({ service, onClose, onInquire }: ServiceModalProps) {
  return (
    <AnimatePresence>
      {service && (
        <DetailDialog title={service.title} onClose={onClose}
          action={<button className="btn-primary-depth action" onClick={() => { onClose(); onInquire(); }}>Inquire about this service <ArrowUpRight size={17} /></button>}>
          <p className="copy">{service.description}</p>
          <DetailList title="Service scope" items={service.scope} />
          <div><h3 className="font-semibold mb-2">Typical handover</h3><p className="copy text-[15px]">{service.handover}</p></div>
        </DetailDialog>
      )}
    </AnimatePresence>
  );
}
