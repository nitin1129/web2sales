import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Import this first. It loads apps/api/.env whatever folder the app was started
// from; variables set in the hosting panel win over the file.
const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(here, '../.env') });

/** Built website (npm run build). */
export const WEB_DIR = path.resolve(process.env.WEB_DIR || path.join(here, '../../../dist/apps/web'));

/**
 * Posts, uploaded images, videos and partner registrations. On a server, set
 * DATA_DIR to a folder outside the app, so a new deployment can't replace it.
 */
export const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(here, '../data'));
