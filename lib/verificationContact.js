export const VERIFICATION_CHANNELS = {
    instagram: { label: 'Instagram', recipient: '@bonebattlecards', url: 'https://ig.me/m/bonebattlecards' },
    telegram: { label: 'Telegram', recipient: '@just_joker_jx', url: 'https://t.me/just_joker_jx' },
    twitter: { label: 'X (Twitter)', recipient: '@justlickitjx', url: 'https://x.com/justlickitjx' },
    bluesky: { label: 'Bluesky', recipient: '@pupjoker.bsky.social', url: 'https://bsky.app/profile/pupjoker.bsky.social' },
};

export function getVerificationContact(card) {
    const platform = card.contactPlatform ?? 'instagram';
    if (!Object.hasOwn(VERIFICATION_CHANNELS, platform)) return null;

    const usesPublicInstagram = platform === 'instagram' && (card.socialPlatform ?? 'instagram') === 'instagram';
    const value = usesPublicInstagram ? card.socialLink : card.contactHandle;
    if (typeof value !== 'string') return null;
    const handle = value.trim().replace(/^@/, '').trim();
    return handle ? { label: VERIFICATION_CHANNELS[platform].label, account: `@${handle}` } : null;
}
