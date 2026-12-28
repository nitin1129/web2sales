import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '../../data');
const PARTNERS_FILE = path.join(DATA_DIR, 'partners.json');

/**
 * WPN partner registrations, stored as a flat JSON file (same pattern as
 * blog-store / video-store).
 *
 * SECURITY NOTE: these records contain Aadhaar and bank details. The file is
 * written with 0600 permissions and every read path in routes/partners.js is
 * behind requireAuth. If this data ever needs to leave the box, encrypt it at
 * rest first — see the note in routes/partners.js.
 */

const ensureInit = async () => {
	await fs.mkdir(DATA_DIR, { recursive: true });
	try {
		await fs.access(PARTNERS_FILE);
	} catch {
		await fs.writeFile(PARTNERS_FILE, '[]', { encoding: 'utf8', mode: 0o600 });
	}
};

export const readPartners = async () => {
	await ensureInit();
	const raw = await fs.readFile(PARTNERS_FILE, 'utf8');
	try {
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
};

export const writePartners = async (partners) => {
	await ensureInit();
	await fs.writeFile(PARTNERS_FILE, JSON.stringify(partners, null, 2), 'utf8');
	await fs.chmod(PARTNERS_FILE, 0o600).catch(() => {});
};

export const newPartnerId = () => crypto.randomBytes(9).toString('hex');

/**
 * Referral codes are what partners actually share, so they need to be short,
 * unambiguous when spoken aloud, and unique. Derived from the partner's name
 * plus a random suffix; collisions are re-rolled by the caller.
 */
export const buildReferralCode = (fullName, existingCodes = new Set()) => {
	const base =
		String(fullName || '')
			.toUpperCase()
			.replace(/[^A-Z]/g, '')
			.slice(0, 4) || 'WPN';

	// Excludes I, O, 0, 1 — the characters people mishear or mistype most.
	const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
	for (let attempt = 0; attempt < 50; attempt += 1) {
		let suffix = '';
		for (let i = 0; i < 4; i += 1) {
			suffix += alphabet[crypto.randomInt(0, alphabet.length)];
		}
		const code = `${base}-${suffix}`;
		if (!existingCodes.has(code)) return code;
	}
	return `WPN-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
};

export const PARTNER_STATUSES = ['pending', 'verified', 'rejected'];
