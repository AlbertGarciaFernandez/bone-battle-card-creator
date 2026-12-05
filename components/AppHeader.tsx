'use client';

import React from 'react';
import NextImage from 'next/image';
import { Send, HelpCircle, Gift } from 'lucide-react';

interface AppHeaderProps {
    submissionType: 'new' | 'update';
    canSend: boolean;
    onSend: () => void;
    onExportTXT: () => void;
    onExportCSV: () => void;
    onExportJSON: () => void;
    onScrollToSupport?: () => void;
    onScrollToFAQ?: () => void;
}

export default function AppHeader({ submissionType, canSend, onSend, onScrollToSupport, onScrollToFAQ }: AppHeaderProps) {
    return (
        <header className="bg-[#080808] border-b border-white/15 sticky top-0 z-40">
            <div className="bb-wrap py-2 flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-3">
                    <NextImage
                        src="/bb_logo_t.png"
                        alt="Bone Battle Logo"
                        width={48}
                        height={48}
                        className="size-9 sm:size-12 shrink-0 object-contain"
                    />
                    <NextImage
                        src="/bb_logotext_t.png"
                        alt="Bone Battle"
                        width={160}
                        height={32}
                        className="h-8 w-auto object-contain hidden lg:block"
                    />
                    <div className="font-extrabold tracking-wide text-xs uppercase leading-tight">
                        Creation Hub
                    </div>
                    <div className={`hidden md:block font-bold tracking-wide text-xs px-2.5 py-1 rounded-full uppercase border ${submissionType === 'update' ? 'bb-accent border-current' : 'bb-muted border-white/20'}`}>
                        {submissionType === 'update' ? 'Update Existing Card' : 'New Card'}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {onScrollToSupport && (
                        <button
                            type="button"
                            onClick={onScrollToSupport}
                             aria-label="Support Bone Battle" className="bb-header-link"
                        >
                            <Gift size={14} />
                             <span className="hidden md:inline">Support</span>
                        </button>
                    )}
                    {onScrollToFAQ && (
                        <button
                            type="button"
                            onClick={onScrollToFAQ}
                             aria-label="FAQs" className="bb-header-link"
                        >
                            <HelpCircle size={14} />
                             <span className="hidden md:inline">FAQs</span>
                        </button>
                    )}
                    
                    <div className="w-px h-6 bg-white/15 mx-1 hidden sm:block" />
                    
                    <button
                        onClick={onSend}
                        disabled={!canSend}
                        className="bb-action items-center gap-2"
                        title={canSend ? 'Send to BoneBattleCards' : submissionType === 'update' ? 'Complete all card fields and enter the existing card number' : 'Total bones must be 50–70 (or select Dog Tricks to balance)'}
                    >
                        <Send size={16} />
                        Send
                    </button>
                    {/* Export buttons temporarily disabled
                    <div className="w-px h-8 bg-slate-800 mx-1 hidden sm:block" />
                    <button
                        onClick={onExportTXT}
                        className="hidden sm:flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white text-sm px-4 py-2 rounded-lg border border-green-600 transition-colors shadow-lg"
                        title="Export for Adobe Photoshop Variables"
                    >
                        <FileText size={16} />
                        TXT
                    </button>
                    <button
                        onClick={onExportCSV}
                        className="hidden sm:flex items-center gap-2 bg-teal-700 hover:bg-teal-600 text-white text-sm px-4 py-2 rounded-lg border border-teal-600 transition-colors shadow-lg"
                        title="Export as CSV"
                    >
                        <FileText size={16} />
                        CSV
                    </button>
                    <button
                        onClick={onExportJSON}
                        className="hidden sm:flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-sm px-4 py-2 rounded-lg border border-slate-700 transition-colors"
                    >
                        <Download size={16} />
                        JSON
                    </button>
                    */}
                </div>
            </div>

        </header>
    );
}
