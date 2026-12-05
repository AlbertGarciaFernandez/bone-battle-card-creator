'use client';

import React from 'react';
import EditorDialog from './EditorDialog';
import Link from 'next/link';
import {
    X, Instagram, Loader2, CheckCircle, AlertCircle, Send, MessageCircle, ShieldAlert
} from 'lucide-react';

interface SendModalProps {
    isOpen: boolean;
    onClose: () => void;
    contactPlatform?: 'instagram' | 'telegram';
    telegramHandle?: string;
    submissionType: 'new' | 'update';
    submitStatus: 'idle' | 'sending' | 'success' | 'error';
    sendError: string | null;
    isSending: boolean;
    isSendDisabled: boolean;
    onSubmit: () => void;
    onClearError: () => void;
    onContinue?: () => void;
}

export default function SendModal({
    isOpen, onClose, contactPlatform = 'instagram', telegramHandle, submissionType,
    submitStatus, sendError, isSending, isSendDisabled, onSubmit, onClearError, onContinue
}: SendModalProps) {
    const isTelegram = contactPlatform === 'telegram';
    const tgHandle = (telegramHandle || '').replace(/^@/, '');
    if (!isOpen) return null;

    return (
        <EditorDialog titleId="send-modal-title" onDismiss={onClose}>
                {/* Header */}
                <div className="p-4 sm:p-6 border-b border-white/15 flex justify-between items-center gap-3 bg-neutral-900">
                    <div>
                        <h2 id="send-modal-title" data-dialog-heading tabIndex={-1} className="text-xl font-extrabold uppercase tracking-tight">{submitStatus === 'success' ? 'Request sent' : 'Before you send'}</h2>
                        <p className="bb-muted text-sm">{submitStatus === 'success' ? 'Verify your identity to complete your request.' : 'Read this carefully before submitting your card.'}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-neutral-600 text-white"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-6 space-y-6">

                    {/* Socials */}
                    <div className="bb-panel flex flex-col sm:flex-row gap-4 items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-neutral-800 p-2 rounded-md text-[#00fb01]">
                                <Instagram size={20} />
                            </div>
                            <div className="text-sm">
                                <p className="font-bold text-white">Follow us!</p>
                                <p className="text-neutral-400 text-xs">Stay updated on new cards &amp; events.</p>
                            </div>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            <a href="https://instagram.com/joker.pup.jx" target="_blank" rel="noopener noreferrer" className="bb-secondary inline-flex min-h-11 items-center text-xs">@joker.pup.jx</a>
                            <a href="https://instagram.com/bonebattlecards" target="_blank" rel="noopener noreferrer" className="bb-secondary inline-flex min-h-11 items-center text-xs">@bonebattlecards</a>
                            <a href="https://instagram.com/pup.hunter071" target="_blank" rel="noopener noreferrer" className="bb-secondary inline-flex min-h-11 items-center text-xs">@pup.hunter071</a>
                        </div>
                    </div>

                    {/* What's Next */}
                    {submitStatus === 'idle' && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-[#00fb01]">
                                <CheckCircle size={18} />
                                <h3 className="font-bold uppercase text-sm tracking-wider">{"What's Next?"}</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="bg-neutral-800/30 p-3 rounded-lg border border-neutral-800">
                                    <p className="text-xs text-neutral-300 mb-1 font-bold">1. Submit Request</p>
                                    <p className="text-xs text-neutral-400">Click &quot;Send Request&quot; below. The app will capture your card and send the data securely.</p>
                                </div>
                                <div className="bg-amber-950/30 p-3 rounded-lg border border-amber-700/40">
                                    <p className="text-xs text-amber-300 mb-1 font-bold">2. Verification message</p>
                                    <p className="text-xs text-amber-200/80">After it sends successfully, you will be asked to message {isTelegram ? '@just_joker_jx on Telegram' : '@bonebattlecards on Instagram'} to verify your identity. This prevents spam!</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mt-2 text-xs text-neutral-400">
                                <MessageCircle size={14} />
                                <span>Online form help: <Link href="https://www.bonebattle.me/faqs" className="text-neutral-300 hover:text-white underline">visit the FAQs</Link>. Card creators do not handle technical issues with the form.</span>
                            </div>
                        </div>
                    )}

                    {submitStatus === 'sending' && (
                        <div role="status" className="flex flex-col items-center justify-center p-6 bg-neutral-950 rounded-xl border border-neutral-600 ">
                            <Loader2 className="w-10 h-10 text-[#00fb01] motion-safe:animate-spin mb-4" />
                            <p className="text-white font-bold">Capturing card and sending request...</p>
                            <p className="text-neutral-300 text-xs mt-1">This might take a few seconds.</p>
                        </div>
                    )}

                    {submitStatus === 'success' && (
                        <div className="space-y-6 ">
                            <div role="status" className="flex flex-col items-center justify-center p-6 bg-green-900/10 rounded-xl border border-green-500/30">
                                <CheckCircle className="w-10 h-10 text-green-500 mb-2" />
                                <p className="text-green-200 font-bold text-center uppercase tracking-wider text-xl">Form Submitted!</p>
                                <p className="text-green-400/80 text-sm mt-1 text-center">
                                    {submissionType === 'update' ? 'Your card update request has been sent securely.' : 'Your new card request has been sent securely.'}
                                </p>
                            </div>

                            {/* ── VERIFICATION WARNING — high visibility ── */}
                            <div className="relative rounded-xl border border-amber-500/70 bg-neutral-950 p-4">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="bg-amber-500/20 p-2 rounded-lg text-amber-400 shrink-0">
                                        <ShieldAlert size={22} />
                                    </div>
                                    <p className="font-bold text-amber-300 text-lg uppercase tracking-wide">Verification Required</p>
                                </div>

                                {isTelegram ? (
                                    <>
                                        <p className="text-amber-100 text-base leading-relaxed mb-4">
                                            Now you <span className="font-bold text-white">MUST</span> message{' '}
                                            <a
                                                href="https://t.me/just_joker_jx"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-bold text-white underline underline-offset-2 hover:text-white transition-colors"
                                            >
                                                @just_joker_jx
                                            </a>{' '}
                                            on Telegram to confirm that <span className="font-bold text-white">this is really your request, for your own card</span>.
                                            Requests without verification will NOT be processed.
                                        </p>
                                        <a
                                            href={`https://t.me/just_joker_jx${tgHandle ? `?start=${tgHandle}` : ''}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bb-action w-full text-center"
                                        >
                                            ✈ Message @just_joker_jx on Telegram
                                        </a>
                                    </>
                                ) : (
                                    <>
                                        <p className="text-amber-100 text-base leading-relaxed mb-4">
                                            Now you <span className="font-bold text-white">MUST</span> send a DM to{' '}
                                            <a
                                                href="https://instagram.com/bonebattlecards"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-bold text-amber-300 underline underline-offset-2 hover:text-white transition-colors"
                                            >
                                                @bonebattlecards
                                            </a>{' '}
                                            on Instagram to confirm that <span className="font-bold text-white">this is really your request, for your own card</span>.
                                            Requests without verification will NOT be processed.
                                        </p>
                                        <a
                                            href="https://ig.me/m/bonebattlecards"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bb-action w-full text-center"
                                        >
                                            <Instagram size={20} />
                                            DM @bonebattlecards on Instagram
                                        </a>
                                    </>
                                )}
                            </div>
                            <div className="rounded-xl border border-neutral-700 bg-neutral-800/40 p-4 text-center">
                                <p className="text-sm text-neutral-300">BoneBattleCards is made because our team loves doing it. Card creation and shipping for our own cards are free, and supporting the creators is optional.</p>
                                <Link href="https://www.bonebattle.me/team-bonebattle/how-to-support" className="inline-block mt-3 text-sm font-bold text-white underline underline-offset-4">
                                    Support BoneBattle
                                </Link>
                            </div>
                        </div>
                    )}

                    {submitStatus === 'error' && (
                        <div role="alert" className="flex flex-col items-center justify-center p-4 bg-red-900/10 rounded-xl border border-red-500/30">
                            <AlertCircle className="w-10 h-10 text-red-500 mb-4" />
                            <p className="text-red-200 font-bold text-center">Error sending request</p>
                            <p className="break-all text-red-300 text-sm mt-2 text-center bg-red-950/50 p-2 rounded">{sendError}</p>
                            <button
                                type="button"
                                onClick={onClearError}
                                className="bb-secondary mt-4"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    <div className="text-center pt-4 border-t border-neutral-800">
                        <p className="text-lg font-bold text-white">
                            {'"Welcome to Bone Battle Collection. Ready to fight?"'}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 sm:p-6 border-t border-white/15 bg-neutral-900 flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="bb-secondary"
                    >
                        {submitStatus === 'success' ? 'Close' : 'Cancel'}
                    </button>
                    {submitStatus === 'success' ? (
                        <button
                            type="button"
                            onClick={onContinue || onClose}
                            className="bb-action flex items-center gap-2"
                        >
                            Continue
                        </button>
                    ) : (
                        <button
                            type="button"
                            disabled={isSendDisabled}
                            onClick={onSubmit}
                            className="bb-action flex items-center gap-2"
                        >
                            {isSending ? (
                                <><Loader2 size={16} className="motion-safe:animate-spin" />Sending...</>
                            ) : (
                                <><Send size={16} />Send Request</>
                            )}
                        </button>
                    )}
                </div>
        </EditorDialog>
    );
}
