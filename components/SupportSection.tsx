'use client';

import React from 'react';
import { Gift, Globe, Heart, Sparkles } from 'lucide-react';

interface SupportSectionProps {
    onDeveloperSupport: () => void;
}

export default function SupportSection({ onDeveloperSupport }: SupportSectionProps) {
    return (
        <div className="mt-12 max-w-5xl mx-auto py-8 border-t border-white/15 scroll-mt-28">
            <div className="bb-ribbon inline-flex items-center gap-3 mb-6 px-4 py-3">
                <div className="shrink-0">
                    <Gift size={28} />
                </div>
                <h2 className="text-lg sm:text-2xl">Support Bone Battle</h2>
            </div>

            <div className="bb-panel bb-muted text-sm space-y-6 leading-relaxed p-4 sm:p-8">
                <p className="font-medium text-lg">
                    {"We're doing all of this because we love to and thus won't charge anything (you should cover shipping costs and prints of your own cards though)."}
                </p>
                <p className="italic text-base">
                    {"If you want to support the creators and developers, here are some ways you can help:"}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 items-stretch">
                    {/* Option A */}
                    <div className="bb-tile flex min-h-48 h-full flex-col justify-between gap-6 p-4 sm:p-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <Heart size={18} className="bb-accent" />
                            </div>
                            <span className="text-white font-bold">BoneBattleCards (The Creator)</span>
                        </div>
                        <a
                            href="https://www.bonebattle.me/team-bonebattle/how-to-support"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bb-action flex text-center no-underline"
                        >
                            See how you can support BoneBattle
                        </a>
                    </div>

                    {/* Option C */}
                    <div className="bb-tile relative group h-full min-h-48 flex flex-col overflow-hidden p-4 sm:p-6">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Sparkles size={50} className="text-white" />
                        </div>
                        <div className="relative z-10 flex h-full flex-col gap-3">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <Globe size={18} className="bb-accent" />
                                </div>
                                <div>
                                    <span className="bb-muted font-bold text-sm block">The Developer</span>
                                    <h4 className="text-white font-extrabold text-sm">CodeHunter Lab</h4>
                                </div>
                            </div>
                            <p className="text-xs leading-relaxed font-medium">
                                Support development to keep features updated and free!
                            </p>
                            <button
                                type="button"
                                onClick={onDeveloperSupport}
                                className="bb-action mt-auto w-full flex items-center gap-2"
                            >
                                <Heart size={14} fill="currentColor" />
                                Support Lab
                            </button>
                        </div>
                    </div>
                </div>

                <p className="text-center text-sm italic mt-8 border-t border-white/15 pt-6">
                    {"Feel free to support any way you want, or just enjoy the cards and game for free. We're happy when you are! ^^"}
                </p>
            </div>
        </div>
    );
}
