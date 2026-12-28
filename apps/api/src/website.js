import fs from 'fs';
import path from 'path';
import express from 'express';
import { redirectFor } from '../../web/src/lib/redirects.js';
import { WEB_DIR } from './env.js';

const INDEX = path.join(WEB_DIR, 'index.html');

// Never cached, so visitors get a new version of the site straight away.
const sendIndex = (res) => {
	res.set('Cache-Control', 'no-cache');
	res.sendFile(INDEX);
};

/**
 * Serves the built website from the same app as the API: 301s for moved pages,
 * the built files, and index.html for every page address (the router in the
 * browser picks the page). Does the job public/.htaccess does on static hosting.
 */
export const website = () => {
	const router = express.Router();

	router.use((req, res, next) => {
		const to = req.method === 'GET' || req.method === 'HEAD' ? redirectFor(req.path) : null;
		if (!to) return next();
		const query = req.originalUrl.split('?')[1];
		res.redirect(301, query ? `${to}?${query}` : to);
	});

	// File names in /assets change with their content, so they can be kept for a year.
	router.use('/assets', express.static(path.join(WEB_DIR, 'assets'), { maxAge: '1y', immutable: true, fallthrough: false }));
	router.use(express.static(WEB_DIR, { index: false, redirect: false, maxAge: '1h' }));

	router.get(/.*/, (req, res, next) => {
		// Unknown API addresses and missing files are real 404s, not pages.
		if (/^\/(api|images)(\/|$)|\/\./.test(req.path) || path.extname(req.path)) return next();
		sendIndex(res);
	});

	return router;
};

export const hasWebsite = () => fs.existsSync(INDEX);
