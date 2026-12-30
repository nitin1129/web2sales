import './env.js';
import './utils/import-data.js';
import compression from 'compression';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import routes from './routes/index.js';
import logger from './utils/logger.js';
import { IMAGES_DIR } from './utils/blog-store.js';
import { hasWebsite, website } from './website.js';


const app = express();

process.on('uncaughtException', (error) => {
	logger.error('Uncaught exception:', error);
});
  
process.on('unhandledRejection', (reason, promise) => {
	logger.error('Unhandled rejection at:', promise, 'reason:', reason);
});

process.on('SIGINT', async () => {
	logger.info('Interrupted');
	process.exit(0);
});

process.on('SIGTERM', async () => {
	logger.info('SIGTERM signal received');

	await new Promise(resolve => setTimeout(resolve, 3000));

	logger.info('Exiting');
	process.exit();
});

app.use(helmet({
	crossOriginResourcePolicy: { policy: 'cross-origin' },
	// The website loads Razorpay, Google Analytics, Google Fonts and YouTube, and
	// Razorpay opens its own window. The default policies would block them.
	contentSecurityPolicy: false,
	crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
	referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
}));
app.use(compression());
app.use(cors({
	origin: process.env.CORS_ORIGIN || true,
	credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/images', express.static(IMAGES_DIR, { maxAge: '7d' }));
app.use('/', routes());

if (hasWebsite()) {
	app.use(website());
} else {
	logger.warn('No built website found: only the API is running. Run "npm run build" first.');
}

app.use((err, req, res, next) => {
	logger.error(err.stack);

	if (res.headersSent) {
		return next(err);
	}

	// Missing files and oversized or broken requests carry their own 4xx status.
	const status = err.status >= 400 && err.status < 500 ? err.status : 500;
	res.status(status).json({
		error: status === 404 ? 'Not found' : 'Something went wrong!',
	});
});

app.use((req, res) => {
	res.status(404).json({ error: 'Route not found' });
});

const port = process.env.PORT || 3001;

app.listen(port, () => {
	logger.info(`🚀 Web2Sales running on http://localhost:${port}`);
});

export default app;