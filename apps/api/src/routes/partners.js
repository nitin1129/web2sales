import { Router } from 'express';
import {
	readPartners,
	writePartners,
	newPartnerId,
	buildReferralCode,
	PARTNER_STATUSES
} from '../utils/partner-store.js';
import { requireAuth } from '../utils/auth.js';

const router = Router();

const noStore = (res) => {
	res.set('Cache-Control', 'no-store, max-age=0, must-revalidate');
};

// --- server-side validation -------------------------------------------------
// Mirrors apps/web/src/lib/partnerValidation.js. Duplicated rather than shared
// because the browser bundle can't import from apps/api — if you change a rule
// in one place, change it in the other.

const VERHOEFF_D = [
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
	[1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
	[2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
	[3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
	[4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
	[5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
	[6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
	[7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
	[8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
	[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
];

const VERHOEFF_P = [
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
	[1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
	[5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
	[8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
	[9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
	[4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
	[2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
	[7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
];

const isVerhoeffValid = (digits) => {
	let c = 0;
	const reversed = String(digits).split('').reverse();
	for (let i = 0; i < reversed.length; i += 1) {
		const digit = Number(reversed[i]);
		if (Number.isNaN(digit)) return false;
		c = VERHOEFF_D[c][VERHOEFF_P[i % 8][digit]];
	}
	return c === 0;
};

// 28 states + 8 union territories, lowercased for comparison. Mirrors
// apps/web/src/lib/indianStates.js — keep the two in sync.
const INDIAN_STATES = new Set(
	[
		'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
		'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
		'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
		'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
		'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
		'Andaman and Nicobar Islands', 'Chandigarh',
		'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
		'Ladakh', 'Lakshadweep', 'Puducherry'
	].map((s) => s.toLowerCase())
);

const str = (v) => String(v ?? '').trim();

const validate = (body) => {
	const errors = {};
	const fullName = str(body.fullName);
	const phone = str(body.phone).replace(/\D/g, '');
	const email = str(body.email);
	const address1 = str(body.address1);
	const city = str(body.city);
	const state = str(body.state);
	const pin = str(body.pin).replace(/\D/g, '');
	const upiId = str(body.upiId);
	const bankAccount = str(body.bankAccount);
	const ifsc = str(body.ifsc).toUpperCase();
	const aadhaar = str(body.aadhaar).replace(/\D/g, '');

	if (fullName.length < 3 || fullName.length > 80 || !/^[A-Za-z][A-Za-z\s.'-]*$/.test(fullName))
		errors.fullName = 'Invalid full name';
	if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'Invalid Indian mobile number';
	if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email))
		errors.email = 'Invalid email address';
	if (address1.length < 6 || address1.length > 160) errors.address1 = 'Invalid address';
	if (city.length < 2 || city.length > 60 || !/^[A-Za-z][A-Za-z\s.'-]*$/.test(city))
		errors.city = 'Invalid city';
	if (!INDIAN_STATES.has(state.toLowerCase()))
		errors.state = 'Must be an Indian state or union territory';
	if (!/^[1-9]\d{5}$/.test(pin)) errors.pin = 'Invalid 6-digit PIN code';
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{1,255}@[a-zA-Z]{2,64}$/.test(upiId))
		errors.upiId = 'Invalid UPI ID';
	if (!/^\d{9,18}$/.test(bankAccount)) errors.bankAccount = 'Invalid bank account number';
	if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) errors.ifsc = 'Invalid IFSC code';
	if (aadhaar.length !== 12 || /^[01]/.test(aadhaar) || !isVerhoeffValid(aadhaar))
		errors.aadhaar = 'Invalid Aadhaar number';

	return {
		errors,
		clean: {
			fullName,
			phone,
			email,
			address1,
			city,
			state,
			pin,
			upiId,
			bankAccount,
			ifsc,
			aadhaar
		}
	};
};

/**
 * Admin list view. Aadhaar and the bank account are truncated to their last 4
 * digits so day-to-day dashboard use doesn't spray full identifiers around —
 * the full values come from GET /:id/sensitive, which is a deliberate,
 * separately-audited step.
 */
const listFields = (p) => ({
	id: p.id,
	referralCode: p.referralCode,
	status: p.status,
	fullName: p.fullName,
	phone: p.phone,
	email: p.email,
	address1: p.address1,
	city: p.city,
	state: p.state,
	pin: p.pin,
	upiId: p.upiId,
	ifsc: p.ifsc,
	bankAccountLast4: String(p.bankAccount || '').slice(-4),
	aadhaarLast4: String(p.aadhaar || '').slice(-4),
	agreementVersion: p.agreementVersion,
	acceptedAt: p.acceptedAt,
	createdAt: p.createdAt,
	updatedAt: p.updatedAt,
	notes: p.notes || ''
});

// --- public: submit a registration -----------------------------------------
router.post('/', async (req, res, next) => {
	try {
		const body = req.body || {};

		if (body.agreed === false) {
			return res.status(400).json({ error: 'The Partner Agreement must be accepted' });
		}

		const { errors, clean } = validate(body);
		if (Object.keys(errors).length > 0) {
			return res.status(400).json({ error: 'Validation failed', fields: errors });
		}

		const partners = await readPartners();

		// One enrolment per person. Phone is the practical identity key here;
		// Aadhaar catches someone re-registering under a second number.
		const duplicate = partners.find(
			(p) => p.phone === clean.phone || p.email.toLowerCase() === clean.email.toLowerCase() || p.aadhaar === clean.aadhaar
		);
		if (duplicate) {
			return res.status(409).json({
				error: 'A partner is already registered with these details.',
				referralCode: duplicate.referralCode
			});
		}

		const now = new Date().toISOString();
		const existingCodes = new Set(partners.map((p) => p.referralCode));

		const partner = {
			id: newPartnerId(),
			referralCode: buildReferralCode(clean.fullName, existingCodes),
			status: 'pending',
			...clean,
			agreementVersion: str(body.agreementVersion) || 'unknown',
			acceptedAt: str(body.acceptedAt) || now,
			// Retained as evidence of consent under Clause 12.1 / DPDP Act.
			consentIp: req.ip || '',
			consentUserAgent: str(req.headers['user-agent']).slice(0, 300),
			notes: '',
			createdAt: now,
			updatedAt: now
		};

		partners.push(partner);
		await writePartners(partners);

		// Deliberately minimal response — never echo the stored PII back to a
		// public caller.
		res.status(201).json({
			ok: true,
			referralCode: partner.referralCode,
			status: partner.status
		});
	} catch (err) {
		next(err);
	}
});

// --- admin: list -----------------------------------------------------------
router.get('/', requireAuth, async (req, res, next) => {
	try {
		const partners = await readPartners();
		const sorted = [...partners].sort(
			(a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
		);
		noStore(res);
		res.json(sorted.map(listFields));
	} catch (err) {
		next(err);
	}
});

// --- admin: full payout details for one partner ----------------------------
router.get('/:id/sensitive', requireAuth, async (req, res, next) => {
	try {
		const partners = await readPartners();
		const partner = partners.find((p) => p.id === req.params.id);
		if (!partner) return res.status(404).json({ error: 'Not found' });
		noStore(res);
		res.json({
			id: partner.id,
			bankAccount: partner.bankAccount,
			aadhaar: partner.aadhaar
		});
	} catch (err) {
		next(err);
	}
});

// --- admin: update status / notes ------------------------------------------
router.patch('/:id', requireAuth, async (req, res, next) => {
	try {
		const partners = await readPartners();
		const idx = partners.findIndex((p) => p.id === req.params.id);
		if (idx === -1) return res.status(404).json({ error: 'Not found' });

		const { status, notes } = req.body || {};
		if (status !== undefined && !PARTNER_STATUSES.includes(status)) {
			return res.status(400).json({ error: `status must be one of: ${PARTNER_STATUSES.join(', ')}` });
		}

		partners[idx] = {
			...partners[idx],
			status: status !== undefined ? status : partners[idx].status,
			notes: notes !== undefined ? str(notes).slice(0, 1000) : partners[idx].notes,
			updatedAt: new Date().toISOString()
		};

		await writePartners(partners);
		noStore(res);
		res.json(listFields(partners[idx]));
	} catch (err) {
		next(err);
	}
});

// --- admin: delete ---------------------------------------------------------
router.delete('/:id', requireAuth, async (req, res, next) => {
	try {
		const partners = await readPartners();
		const idx = partners.findIndex((p) => p.id === req.params.id);
		if (idx === -1) return res.status(404).json({ error: 'Not found' });
		partners.splice(idx, 1);
		await writePartners(partners);
		res.json({ ok: true });
	} catch (err) {
		next(err);
	}
});

export default router;
