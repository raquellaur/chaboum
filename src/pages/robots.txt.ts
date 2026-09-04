import type { APIRoute } from 'astro';

/**
 * robots.txt généré dynamiquement pour pointer vers le sitemap.
 * Nécessite `SITE` dans l’environnement (voir `.env.example`).
 */
export const GET: APIRoute = ({ site }) => {
	const lines = ['User-agent: *', 'Allow: /', ''];

	if (site) {
		lines.push(`Sitemap: ${new URL('sitemap-index.xml', site).href}`, '');
	}

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
