import { getCollection, type CollectionEntry } from 'astro:content';

export type EventEntry = CollectionEntry<'events'>;

/** Tous les événements passés, du plus récent au plus ancien. */
export async function getPastEvents(): Promise<EventEntry[]> {
	const events = await getCollection('events');
	return events.sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
}

/** Format de date lisible en français (ex. 21 juin 2025). */
export function formatEventDate(date: Date): string {
	return date.toLocaleDateString('fr-FR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	});
}
