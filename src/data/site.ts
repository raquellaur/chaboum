/**
 * Infos générales du site — faciles à modifier sans toucher aux pages.
 *
 * Hiérarchie de marque :
 * - Marque principale du site : **Chaboum** (troupe de batucada)
 * - Association porteuse : **Sous le Chêne**
 * - Logos : `src/assets/logos/logo-chaboum.jpg` et `logo-sous_le_chene.jpg`
 */
export const site = {
	name: 'Chaboum',
	tagline: 'Batucada',
	/** Description SEO par défaut (pages sans description dédiée) */
	description:
		"Chaboum est une troupe de batucada (fanfare de percussions brésiliennes) rattachée à l'association Sous le Chêne, basée à Chabanière (Rhône). Elle anime des événements locaux et propose des ateliers réguliers de percussions.",
	lang: 'fr',

	/**
	 * URL publique du site (sans slash final).
	 * À renseigner avant le déploiement pour les balises Open Graph / canoniques.
	 * Exemple : 'https://chaboum.fr'
	 */
	url: '',

	association: {
		name: 'Sous le Chêne',
	},

	location: {
		commune: 'Chabanière',
		place: 'Saint-Didier-sous-Riverie',
		postalCode: '69440',
		department: 'Rhône',
	},

	rehearsals: {
		day: 'jeudi',
		time: '19h30 à 21h',
		venue: 'Gymnase de Saint-Didier-sous-Riverie',
	},

	/**
	 * Contenu de la page /association — modifiable sans toucher au template.
	 */
	about: {
		metaDescription:
			"Découvrez Chaboum, troupe de batucada rattachée à l'association Sous le Chêne à Chabanière (Rhône).",
		intro:
			"Chaboum est une troupe de batucada — une fanfare de percussions brésiliennes — basée sur la commune de Chabanière, dans le Rhône (Saint-Didier-sous-Riverie).",
		batucadaTitle: 'La batucada',
		batucadaText:
			"Une batucada est une formation de percussions inspirée des ritmes brésiliens. On y joue debout, en groupe, avec des instruments de la bateria : surdos, caixas, repiniques, agogôs… Le résultat : une musique puissante, festive et collective.",
		activitiesTitle: 'Nos activités',
		activities: [
			'Animations lors d’événements locaux (fêtes, manifestations, moments collectifs)',
			'Ateliers réguliers de percussions pour apprendre et progresser ensemble',
			'Répétitions de la bateria pour préparer les sorties et les prestations',
		],
		goalsTitle: 'Nos objectifs',
		goals: [
			'Partager le plaisir de la percussion et du jeu en groupe',
			'Animer le territoire avec une présence musicale vivante',
			'Accueillir les curieux et les musicien·nes, débutant·es ou confirmé·es',
		],
		associationTitle: 'Association Sous le Chêne',
		associationText:
			"Chaboum est une activité rattachée à l'association Sous le Chêne. C’est cette association qui porte le projet sur la commune de Chabanière.",
		practiceTitle: 'Informations pratiques',
	},

	/**
	 * Réseaux sociaux — renseigne les URL pour les afficher.
	 * Laisse `href` vide pour masquer un réseau.
	 */
	socialLinks: [
		{ label: 'Facebook', href: '' },
		{ label: 'Instagram', href: '' },
		{ label: 'YouTube', href: '' },
	],

	/** Textes de la page d’accueil (faciles à modifier) */
	home: {
		headline: 'La batucada qui fait vibrer Chabanière',
		lead: 'Percussions brésiliennes, énergie collective et ateliers ouverts à toutes et tous.',
		aboutTitle: 'Une troupe de percussions',
		aboutText:
			"Chaboum est une fanfare de type batucada rattachée à l'association Sous le Chêne. Nous animons des événements locaux et proposons des ateliers réguliers pour apprendre et jouer ensemble.",
		eventTitle: 'Prochain événement',
		eventPlaceholder:
			"L'agenda sera bientôt connecté à Google Calendar. En attendant, retrouvez les dates à venir sur la page Agenda.",
		practiceTitle: 'Rejoindre les ateliers',
		practiceText:
			'Les ateliers de la bateria se tiennent généralement le jeudi de 19h30 à 21h au gymnase de Saint-Didier-sous-Riverie.',
	},
} as const;

/** Liens de navigation principale (Header) */
export const navLinks = [
	{ href: '/', label: 'Accueil' },
	{ href: '/association', label: "L'association" },
	{ href: '/agenda', label: 'Agenda' },
	{ href: '/evenements', label: 'Événements' },
	{ href: '/contact', label: 'Contact' },
] as const;

/** Titre d’onglet : "Page | Chaboum" (ou nom seul sur l’accueil) */
export function pageTitle(page?: string): string {
	return page ? `${page} | ${site.name}` : site.name;
}
