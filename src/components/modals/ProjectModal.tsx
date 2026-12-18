import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { ProjectItem } from '../../types';
import { DetailDialog, DetailList } from './DetailDialog';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussProject: () => void;
}

export function ProjectModal({ project, onClose, onDiscussProject }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <DetailDialog title={project.name} status={project.status} onClose={onClose}
          action={<button className="btn-primary-depth action" onClick={() => { onClose(); onDiscussProject(); }}>Discuss a project <ArrowUpRight size={17} /></button>}>
          {project.image && (
            <a href={project.image} target="_blank" rel="noreferrer" className="block" aria-label="Open full-size image in a new tab">
              <img src={project.image} alt={project.alt} className="rounded-lg w-full max-h-[38vh] object-contain bg-(--canvas-subtle)" />
            </a>
          )}
          <p className="copy">{project.detail}</p>
          <DetailList title="Capabilities" items={project.capabilities} />
          {project.technology && <p className="copy text-sm"><strong>Technology</strong> · {project.technology}</p>}
        </DetailDialog>
      )}
    </AnimatePresence>
  );
}
