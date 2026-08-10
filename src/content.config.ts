import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Événements passés de Chaboum.
 * Chaque fichier Markdown dans src/content/events/ = un événement.
 *
 * Pour en ajouter un :
 * 1. Créer un fichier .md (ex. fete-village-2025.md)
 * 2. Remplir le frontmatter selon le schema ci-dessous
 * 3. (Optionnel) Ajouter des images à côté du fichier ou dans src/assets/events/
 * 4. Rebuild / redéployer le site
 */
const events = defineCollection({
	loader: glob({ base: './src/content/events', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			/** Titre de l’événement */
			title: z.string(),
			/** Date de l’événement (format YYYY-MM-DD) */
			date: z.coerce.date(),
			/** Lieu (salle, village, etc.) */
			location: z.string().optional(),
			/** Résumé court affiché dans la liste */
			description: z.string(),
			/** Image principale (chemin relatif au fichier .md) */
			cover: image().optional(),
			/** Texte alternatif de l’image principale */
			coverAlt: z.string().optional(),
			/** Galerie de photos (simple pour commencer) */
			gallery: z
				.array(
					z.object({
						src: image(),
						alt: z.string(),
					}),
				)
				.optional()
				.default([]),
		}),
});

export const collections = { events };
