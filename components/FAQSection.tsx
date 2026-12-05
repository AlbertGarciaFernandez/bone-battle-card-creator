'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import Link from 'next/link';

const FAQ_ITEMS = [
    {
        question: "Can I use a custom image?",
        answer: "Yes! You can upload any photo you have the rights to. Photos up to 20MB are accepted and optimized automatically before sending."
    },
    {
        question: "What happens if the card capture fails on iOS?",
        answer: "Try submitting again. If the online form continues to have problems, use the website's help options rather than contacting an individual card creator."
    },
    {
        question: "What if my submission fails or the upload is too large?",
        answer: "The app checks image size and optimizes large photos before sending. If submission still fails, try another photo, check your connection, and follow the on-screen error message for the next step."
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="mt-12 max-w-5xl mx-auto py-8 border-t border-white/15 scroll-mt-28">
            <div className="bb-ribbon inline-flex items-center gap-3 mb-6 px-4 py-3">
                <HelpCircle className="shrink-0" size={24} />
                <h2 className="text-lg sm:text-2xl">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
                {FAQ_ITEMS.map((item, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div 
                            key={index} 
                            className={`bb-panel border ${isOpen ? '!border-white/40' : ''} overflow-hidden`}
                        >
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                className="w-full px-4 sm:px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 focus-visible:!outline-offset-[-3px]"
                                onClick={() => setOpenIndex(isOpen ? null : index)}
                            >
                                <span className="font-bold">{item.question}</span>
                                {isOpen ? (
                                    <ChevronUp className="bb-accent shrink-0 ml-4" size={20} />
                                ) : (
                                    <ChevronDown className="bb-muted shrink-0 ml-4" size={20} />
                                )}
                            </button>
                            {isOpen && (
                                <div className="bb-muted px-4 sm:px-6 pb-5 pt-3 text-sm leading-relaxed border-t border-white/10">
                                    {item.answer}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="mt-6 text-center">
                <Link href="https://www.bonebattle.me/faqs" className="bb-accent inline-flex items-center text-sm font-bold hover:text-white underline underline-offset-4">
                    For card and game FAQs, visit BoneBattle.me
                </Link>
            </div>
        </div>
    );
}
