'use client';

import React from 'react';
import { Instagram, Globe, Sparkles, type LucideIcon } from 'lucide-react';

interface FooterLinkDef {
    href: string;
    icon: LucideIcon;
    /** Full label shown from the `sm` breakpoint up. */
    label: string;
    /** Compact label shown on mobile. */
    shortLabel: string;
    className: string;
    /** Brand links render bold + uppercase on desktop. */
    emphasis?: boolean;
}

const LINKS = {
    codehunter: {
        href: 'https://www.codehunterlab.com/',
        icon: Sparkles,
        label: 'CodeHunter Lab',
        shortLabel: 'CodeHunter',
        className: 'text-cyan-300 hover:text-cyan-100',
        emphasis: true,
    },
    hunter: {
        href: 'https://instagram.com/pup.hunter071',
        icon: Instagram,
        label: 'Hunter · pup.hunter071',
        shortLabel: 'Hunter',
        className: 'text-blue-300 hover:text-cyan-200',
    },
    linktree: {
        href: 'https://linktr.ee/bonebattle',
        icon: Globe,
        label: 'Linktree',
        shortLabel: 'Linktree',
        className: 'text-blue-400 hover:text-blue-200',
    },
    bonebattle: {
        href: 'https://instagram.com/bonebattlecards',
        icon: Instagram,
        label: 'BONEBATTLECARDS',
        shortLabel: 'BoneBattle',
        className: 'text-bone-400 hover:text-bone-200',
        emphasis: true,
    },
    joker: {
        href: 'https://instagram.com/joker.pup.jx',
        icon: Instagram,
        label: 'Joker',
        shortLabel: 'Joker',
        className: 'text-bone-400 hover:text-bone-200',
    },
} satisfies Record<string, FooterLinkDef>;

function FooterAnchor({ link }: { link: FooterLinkDef }) {
    const Icon = link.icon;
    return (
        <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
      className="group flex items-center gap-1.5 min-h-[44px] px-1 text-neutral-300 hover:text-white transition-colors"
        >
            <Icon size={14} className="shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
            <span
                className={`text-[10px] sm:text-[11px] tracking-wide whitespace-nowrap ${
                    link.emphasis ? 'font-semibold sm:font-bold sm:uppercase sm:tracking-wider' : 'font-semibold'
                }`}
            >
                <span className="sm:hidden">{link.shortLabel}</span>
                <span className="hidden sm:inline">{link.label}</span>
            </span>
        </a>
    );
}

export default function AppFooter() {
    return (
        <>
            <footer className="pb-[env(safe-area-inset-bottom)] bg-black">
                <div className="border-t border-white/15">
                    {/* Mobile: two compact rows with 44px tap targets */}
                    <div className="sm:hidden px-2 flex flex-col items-center">
                        <div className="flex items-center justify-center gap-0.5">
                            <FooterAnchor link={LINKS.codehunter} />
                            <FooterAnchor link={LINKS.hunter} />
                            <FooterAnchor link={LINKS.linktree} />
                        </div>
                        <div className="flex items-center justify-center gap-0.5">
                            <FooterAnchor link={LINKS.bonebattle} />
                            <span className="text-[10px] text-slate-500">by</span>
                            <FooterAnchor link={LINKS.joker} />
                        </div>
                    </div>

                    {/* Desktop: single row */}
                    <div className="hidden sm:flex max-w-7xl mx-auto px-6 xl:px-10 py-3 items-center justify-between gap-3">
                        {/* Editor preview: CodeHunter Lab */}
                        <div className="flex items-center gap-3">
                            <span className="hidden lg:inline text-[10px] font-bold uppercase tracking-widest text-bone-300">Editor Preview</span>
                            <span className="hidden lg:inline text-[10px] text-slate-400">Created by</span>
                            <FooterAnchor link={LINKS.codehunter} />
                            <FooterAnchor link={LINKS.hunter} />
                        </div>

                        {/* Linktree */}
                        <FooterAnchor link={LINKS.linktree} />

                        {/* BoneBattleCards and Joker Instagram */}
                        <div className="flex items-center gap-3">
                            <FooterAnchor link={LINKS.bonebattle} />
                            <span className="text-[10px] text-slate-400">by</span>
                            <FooterAnchor link={LINKS.joker} />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
