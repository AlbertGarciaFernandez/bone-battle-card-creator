import { Check } from 'lucide-react';

export const sections = [['request', 'Request'], ['identity', 'Identity & photo'], ['bones', 'Bone values'], ['consent', 'Consent']] as const;
export type StepId = (typeof sections)[number][0];

export default function CreatorProgress({ complete, active, onSelect }: {
    complete: boolean[]; active: StepId; onSelect: (step: StepId) => void;
}) {
    return <nav aria-label="Editor steps" className="bb-progress">{sections.map(([id, label], index) =>
        <button type="button" key={id} onClick={() => onSelect(id)} aria-controls={id} aria-current={active === id ? 'step' : undefined}>
            <span className="bb-step-no">0{index + 1}</span> {label}
            {complete[index] && <><Check size={14} aria-hidden="true"/><span className="sr-only"> — complete</span></>}
        </button>)}
    </nav>;
}
