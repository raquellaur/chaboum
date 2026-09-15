import ical, { type CalendarResponse, type VEvent } from 'node-ical';
import { site } from '../data/site';

export type CalendarEventKind = 'prestation' | 'repetition';

export type CalendarEvent = {
	uid: string;
	title: string;
	start: Date;
	end: Date | null;
	allDay: boolean;
	location: string;
	description: string;
	url: string;
	kind: CalendarEventKind;
};

/** Prestations : sorties / animations publiques. */
const prestationIcalFiles = import.meta.glob<string>(
	'../data/calendar/prestations/**/*.ics',
	{ query: '?raw', import: 'default', eager: true },
);

/** Répétitions / ateliers : visibles sur le calendrier, pas dans la liste du bas. */
const repetitionIcalFiles = import.meta.glob<string>(
	'../data/calendar/repetitions/**/*.ics',
	{ query: '?raw', import: 'default', eager: true },
);

/** Nombre de mois affichés / chargés (configurable dans `site.agenda.monthsAhead`). */
export function getAgendaMonthsAhead(): number {
	const value = site.agenda.monthsAhead;
	return Number.isFinite(value) && value > 0 ? Math.floor(value) : 6;
}

function readEnv(name: string): string {
	const value = import.meta.env[name];
	return typeof value === 'string' ? value.trim() : '';
}

/**
 * URL iCal distante optionnelle — traitée comme **prestations**.
 * Les dossiers locaux restent la source principale pour distinguer répétitions / prestations.
 */
export function getCalendarIcalUrl(): string {
	return readEnv('GOOGLE_CALENDAR_ICAL_URL');
}

export function hasCalendarSource(): boolean {
	return (
		getCalendarIcalUrl() !== '' ||
		Object.keys(prestationIcalFiles).length > 0 ||
		Object.keys(repetitionIcalFiles).length > 0
	);
}

function asText(value: unknown): string {
	if (typeof value === 'string') return value.trim();
	if (value && typeof value === 'object' && 'val' in value) {
		return String((value as { val: unknown }).val).trim();
	}
	return '';
}

function stripHtml(value: string): string {
	return value
		.replace(/<br\s*\/?>/gi, '\n')
		.replace(/<\/p>/gi, '\n')
		.replace(/<[^>]+>/g, '')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

function collectEventsFromData(
	data: CalendarResponse,
	now: Date,
	horizon: Date,
	kind: CalendarEventKind,
): CalendarEvent[] {
	const upcoming: CalendarEvent[] = [];

	for (const item of Object.values(data)) {
		if (!item || item.type !== 'VEVENT') continue;
		const event = item as VEvent;

		const instances = ical.expandRecurringEvent(event, {
			from: now,
			to: horizon,
			expandOngoing: true,
		});

		for (const instance of instances) {
			if (instance.end && instance.end < now) continue;
			if (!instance.end && instance.start < now) continue;

			upcoming.push({
				uid: `${kind}-${asText(event.uid) || event.summary}-${instance.start.toISOString()}`,
				title: asText(instance.summary) || 'Événement Chaboum',
				start: instance.start,
				end: instance.end ?? null,
				allDay: instance.isFullDay,
				location: asText(event.location),
				description: stripHtml(asText(event.description)),
				url: asText(event.url),
				kind,
			});
		}
	}

	return upcoming;
}

function loadLocalIcalEvents(
	files: Record<string, string>,
	now: Date,
	horizon: Date,
	kind: CalendarEventKind,
): CalendarEvent[] {
	const upcoming: CalendarEvent[] = [];

	for (const [path, raw] of Object.entries(files)) {
		try {
			const data = ical.parseICS(raw);
			upcoming.push(...collectEventsFromData(data, now, horizon, kind));
		} catch (error) {
			console.error(`[calendar] Impossible de lire ${path} :`, error);
		}
	}

	return upcoming;
}

async function loadRemoteIcalEvents(
	now: Date,
	horizon: Date,
): Promise<CalendarEvent[]> {
	const url = getCalendarIcalUrl();
	if (!url) return [];

	try {
		const data = await ical.async.fromURL(url);
		return collectEventsFromData(data, now, horizon, 'prestation');
	} catch (error) {
		console.error('[calendar] Impossible de charger le flux iCal distant :', error);
		return [];
	}
}

function dedupeAndSort(events: CalendarEvent[]): CalendarEvent[] {
	const seen = new Set<string>();
	const upcoming: CalendarEvent[] = [];

	for (const event of events) {
		if (seen.has(event.uid)) continue;
		seen.add(event.uid);
		upcoming.push(event);
	}

	return upcoming.sort((a, b) => a.start.valueOf() - b.start.valueOf());
}

/**
 * Tous les événements à venir (prestations + répétitions) dans l’horizon configuré.
 * Appelé au build : un nouveau déploiement rafraîchit l’agenda.
 */
export async function getUpcomingCalendarEvents(): Promise<CalendarEvent[]> {
	if (!hasCalendarSource()) return [];

	const now = new Date();
	const horizon = new Date(now);
	horizon.setMonth(horizon.getMonth() + getAgendaMonthsAhead());

	const [localPrestations, localRepetitions, remotePrestations] = await Promise.all([
		Promise.resolve(
			loadLocalIcalEvents(prestationIcalFiles, now, horizon, 'prestation'),
		),
		Promise.resolve(
			loadLocalIcalEvents(repetitionIcalFiles, now, horizon, 'repetition'),
		),
		loadRemoteIcalEvents(now, horizon),
	]);

	return dedupeAndSort([
		...localPrestations,
		...localRepetitions,
		...remotePrestations,
	]);
}

/** Prestations seulement (liste du bas + “prochain événement” sur l’accueil). */
export async function getUpcomingPrestations(limit?: number): Promise<CalendarEvent[]> {
	const events = (await getUpcomingCalendarEvents()).filter(
		(event) => event.kind === 'prestation',
	);
	return typeof limit === 'number' ? events.slice(0, limit) : events;
}

export function formatCalendarDate(date: Date, allDay: boolean): string {
	if (allDay) {
		return date.toLocaleDateString('fr-FR', {
			weekday: 'long',
			day: 'numeric',
			month: 'long',
			year: 'numeric',
		});
	}

	return date.toLocaleString('fr-FR', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	});
}

export function formatCalendarTimeRange(
	start: Date,
	end: Date | null,
	allDay: boolean,
): string {
	if (allDay) {
		const startLabel = formatCalendarDate(start, true);
		if (!end) return `${startLabel} — Journée entière`;
		const endDay = new Date(end);
		// Les fins “all-day” iCal sont exclusives (lendemain)
		endDay.setDate(endDay.getDate() - 1);
		if (endDay.toDateString() === start.toDateString()) {
			return `${startLabel} — Journée entière`;
		}
		return `Du ${startLabel} au ${formatCalendarDate(endDay, true)}`;
	}

	const startLabel = formatCalendarDate(start, false);
	if (!end) return startLabel;

	const sameDay = start.toDateString() === end.toDateString();
	if (sameDay) {
		const endTime = end.toLocaleTimeString('fr-FR', {
			hour: '2-digit',
			minute: '2-digit',
		});
		return `${startLabel} – ${endTime}`;
	}

	return `${startLabel} → ${formatCalendarDate(end, false)}`;
}

/** Ancre HTML stable pour scroller vers un événement (prestations). */
export function eventAnchorId(event: CalendarEvent): string {
	const date = toDayKey(event.start);
	const slug = event.title
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 40);

	return `event-${date}-${slug || 'chaboum'}`;
}

/** Clé jour locale YYYY-MM-DD */
export function toDayKey(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, '0');
	const d = String(date.getDate()).padStart(2, '0');
	return `${y}-${m}-${d}`;
}

export type CalendarMonth = {
	year: number;
	month: number; // 0-11
	label: string;
	/** 7 colonnes (lun→dim), cellules null = hors mois */
	weeks: (CalendarDayCell | null)[][];
};

export type CalendarDayCell = {
	day: number;
	dayKey: string;
	isToday: boolean;
	eventIds: string[];
	eventTitles: string[];
	hasPrestation: boolean;
	hasRepetition: boolean;
	/** Première ancre cliquable (prestation), sinon vide */
	linkId: string | null;
};

/**
 * Construit les grilles mensuelles à partir du mois courant.
 * Le nombre de mois vient de `site.agenda.monthsAhead` si non précisé.
 */
export function buildAgendaMonths(
	events: CalendarEvent[],
	monthCount = getAgendaMonthsAhead(),
): CalendarMonth[] {
	const today = new Date();
	const todayKey = toDayKey(today);

	const eventsByDay = new Map<string, CalendarEvent[]>();
	for (const event of events) {
		const key = toDayKey(event.start);
		const list = eventsByDay.get(key) ?? [];
		list.push(event);
		eventsByDay.set(key, list);
	}

	const months: CalendarMonth[] = [];
	const cursor = new Date(today.getFullYear(), today.getMonth(), 1);

	for (let i = 0; i < monthCount; i++) {
		months.push(buildMonth(cursor.getFullYear(), cursor.getMonth(), todayKey, eventsByDay));
		cursor.setMonth(cursor.getMonth() + 1);
	}

	return months;
}

function buildMonth(
	year: number,
	month: number,
	todayKey: string,
	eventsByDay: Map<string, CalendarEvent[]>,
): CalendarMonth {
	const label = new Date(year, month, 1).toLocaleDateString('fr-FR', {
		month: 'long',
		year: 'numeric',
	});

	const first = new Date(year, month, 1);
	// Lundi = 0 … Dimanche = 6
	const startOffset = (first.getDay() + 6) % 7;
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	const cells: (CalendarDayCell | null)[] = [];
	for (let i = 0; i < startOffset; i++) cells.push(null);

	for (let day = 1; day <= daysInMonth; day++) {
		const dayKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
		const dayEvents = eventsByDay.get(dayKey) ?? [];
		const prestations = dayEvents.filter((event) => event.kind === 'prestation');
		const hasPrestation = prestations.length > 0;
		const hasRepetition = dayEvents.some((event) => event.kind === 'repetition');

		cells.push({
			day,
			dayKey,
			isToday: dayKey === todayKey,
			eventIds: dayEvents.map((event) => eventAnchorId(event)),
			eventTitles: dayEvents.map((event) =>
				event.kind === 'repetition' ? `${event.title} (répétition)` : event.title,
			),
			hasPrestation,
			hasRepetition,
			linkId: hasPrestation ? eventAnchorId(prestations[0]!) : null,
		});
	}

	while (cells.length % 7 !== 0) cells.push(null);

	const weeks: (CalendarDayCell | null)[][] = [];
	for (let i = 0; i < cells.length; i += 7) {
		weeks.push(cells.slice(i, i + 7));
	}

	return { year, month, label, weeks };
}
