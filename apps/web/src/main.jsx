import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';

// Pages load in separate files. If a visitor still has an old page open after a
// new version goes live, those files are gone: reload once to pick up the new ones.
window.addEventListener('vite:preloadError', (event) => {
	const last = Number(sessionStorage.getItem('w2s_reload') || 0);
	if (Date.now() - last < 10000) return;
	event.preventDefault();
	sessionStorage.setItem('w2s_reload', String(Date.now()));
	window.location.reload();
});

ReactDOM.createRoot(document.getElementById('root')).render(
	<App />
);