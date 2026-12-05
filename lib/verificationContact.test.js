import test from 'node:test';
import assert from 'node:assert/strict';
import { getVerificationContact } from './verificationContact.js';

test('lists the sender account separately from the public card social', () => {
    const card = { socialLink: '@cardprofile', contactHandle: ' @sender ' };
    assert.equal(getVerificationContact({ ...card, contactPlatform: 'twitter' }).account, '@sender');
    assert.equal(getVerificationContact({ ...card, contactPlatform: 'bluesky', contactHandle: 'sender.bsky.social' }).account, '@sender.bsky.social');
    assert.equal(getVerificationContact({ ...card, contactPlatform: 'telegram' }).account, '@sender');
});

test('reuses the Instagram social unless the card displays Linktree', () => {
    assert.equal(getVerificationContact({ socialLink: '@cardprofile' }).account, '@cardprofile');
    assert.equal(getVerificationContact({ socialPlatform: 'other', socialLink: 'https://linktr.ee/pup', contactHandle: '@sender' }).account, '@sender');
});

test('requires a sender account and a supported platform', () => {
    assert.equal(getVerificationContact({ contactPlatform: 'bluesky', contactHandle: '@ ' }), null);
    assert.equal(getVerificationContact({ contactPlatform: 'unknown', contactHandle: '@sender' }), null);
});
