import { useLayoutEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import type { CardData } from '../../types';
import CardPreview from '../CardPreview';

export default function PreviewStage({ card }: { card: CardData }) {
    const frame = useRef<HTMLDivElement>(null);
    const native = useRef<HTMLDivElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [size, setSize] = useState({ scale: 1, height: 640 });
    useLayoutEffect(() => {
        const outer = frame.current, inner = native.current;
        if (!outer || !inner) return;
        const measure = () => {
            const scale = Math.min(1, outer.clientWidth / inner.offsetWidth);
            setSize({ scale, height: Math.ceil(inner.offsetHeight * scale) });
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(outer); observer.observe(inner);
        return () => observer.disconnect();
    }, []);
    return <aside aria-label="Live card preview" className="bb-stage">
        <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="bb-eyebrow">Live card preview</h2>
            <button type="button" className="bb-secondary lg:!hidden" aria-expanded={expanded} aria-controls="preview-stage" onClick={() => setExpanded(!expanded)}><Layers size={16}/>{expanded ? 'Hide' : 'Show'} preview</button>
        </div>
        <div id="preview-stage" className="bb-stage-content" data-expanded={expanded}>
            <div className="bb-stage-frame" ref={frame} style={{ height: size.height }}>
                <div className="bb-stage-native" ref={native} style={{ transform: `scale(${size.scale})` }}><CardPreview data={card}/></div>
            </div>
            <p className="bb-muted text-center text-sm mt-4">Preview only. An approved creator makes the final official card.</p>
        </div>
    </aside>;
}
