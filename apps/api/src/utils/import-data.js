import fs from 'fs';
import path from 'path';
import { DATA_DIR } from '../env.js';
import logger from './logger.js';

/**
 * One-time move from the old, separate API app. When IMPORT_DATA_FROM names its
 * data folder and DATA_DIR has no posts yet, everything is copied across before
 * the app starts. The old folder is only read. Later starts do nothing.
 */
const OLD_IMAGES = /https:\/\/api\.web2sales\.in\/images\//g;

export const importData = (from = process.env.IMPORT_DATA_FROM, to = DATA_DIR) => {
	if (!from || fs.existsSync(path.join(to, 'blogs.json'))) return false;
	if (!fs.existsSync(path.join(from, 'blogs.json'))) {
		// Starting with an empty store would stop the import for good.
		throw new Error(`IMPORT_DATA_FROM has no blogs.json: ${from}`);
	}

	const site = (process.env.SITE_URL || 'https://web2sales.in').replace(/\/$/, '');
	fs.mkdirSync(to, { recursive: true, mode: 0o700 });

	for (const name of fs.readdirSync(from)) {
		if (name === 'blogs.json') continue;
		fs.cpSync(path.join(from, name), path.join(to, name), { recursive: true });
	}
	const partners = path.join(to, 'partners.json');
	if (fs.existsSync(partners)) fs.chmodSync(partners, 0o600);

	// Posts go last: their file marks the import as complete.
	const posts = fs.readFileSync(path.join(from, 'blogs.json'), 'utf8').replace(OLD_IMAGES, `${site}/images/`);
	const count = JSON.parse(posts).length;
	fs.writeFileSync(path.join(to, 'blogs.json.tmp'), posts, 'utf8');
	fs.renameSync(path.join(to, 'blogs.json.tmp'), path.join(to, 'blogs.json'));

	logger.info(`Imported ${count} posts and their files from ${from}`);
	return true;
};

importData();
