/**
 * Infos générales du site — faciles à modifier sans toucher aux pages.
 *
 * Hiérarchie de marque :
 * - Marque principale du site : **Chaboum** (troupe de batucada)
 * - Association porteuse : **Sous le Chêne**
 * - Logos : `src/assets/logos/logo-chaboum.png` et `logo-sous_le_chene.jpg`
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
	 * Lue depuis la variable d’environnement SITE (voir `.env.example`).
	 * Exemple : SITE=https://chaboum.fr
	 */
	url: (import.meta.env.SITE as string | undefined)?.replace(/\/$/, '') ?? '',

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
	 * Agenda Google Calendar (vue calendrier + fetch iCal).
	 * Change `monthsAhead` pour afficher plus ou moins de mois (ex. 3, 6, 12).
	 */
	agenda: {
		monthsAhead: 12,
	},

	/**
	 * Coordonnées affichées + destination du formulaire de contact.
	 */
	contact: {
		email: 'raquel.navega@gmail.com',
		phone: '',
		intro:
			'Pour une animation, un atelier, ou toute question sur Chaboum, écris-nous via le formulaire. Nous te répondrons dès que possible.',
	},

	/**
	 * Contenu de la page /qui-sommes-nous — modifiable sans toucher au template.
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
		associationTexts: [
			'L’association est facilitatrice de projets soutenant la création du lien social et du développement local : Café villageois, percussions, groupement d’achat d’agrumes…',
			'Ces projets portés par des collectifs autogérés répondent à différentes valeurs communes : le partage, la bienveillance, la préservation de l’environnement et de l’humain, l’éco-citoyenneté, l’alimentation respectueuse, l’ouverture culturelle et éducative.',
			'Le café villageois, le groupe de percussions brésiliennes (Batucada), le jardin partagé, le groupement d’achat des agrumes de Sicile, le groupement d’achat de pains, farine et pâtes, les ateliers enfants et familles sont tous des collectifs autogérés de l’association Sous le Chêne.',
		],
		practiceTitle: 'Informations pratiques',
	},

	/**
	 * Réseaux sociaux — renseigne les URL pour les afficher.
	 * Laisse `href` vide pour masquer un réseau.
	 */
	socialLinks: [
		{ label: 'Facebook', href: 'https://www.facebook.com/share/1CorshKd4x/' },
		{ label: 'Instagram', href: 'https://www.instagram.com/chaboumbatuc/' },
		{ label: 'YouTube', href: '' },
	],

	/**
	 * Vidéos YouTube mises en avant sur l’accueil.
	 * Ajoute un objet `{ id, title }` — `id` = fin de l’URL youtu.be/XXXX
	 */
	videos: {
		title: 'La troupe en action',
		lead: 'Percussions, énergie et jeu collectif — écoutez la bateria.',
		items: [
			{
				id: '53mVqvIq1n4',
				title: 'Chaboum Batucada',
			},
		],
	},

	/** Textes de la page d’accueil (faciles à modifier) */
	home: {
		headline: 'La batucada qui fait vibrer Chabanière',
		lead: 'Percussions brésiliennes, énergie collective et ateliers ouverts à toutes et tous.',
		aboutTitle: 'Une troupe de percussions',
		aboutText:
			"Chaboum est une fanfare de type batucada rattachée à l'association Sous le Chêne. Nous animons des événements locaux et proposons des ateliers réguliers pour apprendre et jouer ensemble.",
		eventTitle: 'Prochain événement',
		eventPlaceholder:
			"Aucune date à venir pour le moment. Retrouvez l’agenda sur la page Agenda.",
		practiceTitle: 'Rejoindre les ateliers',
		practiceText:
			'Les ateliers de la bateria se tiennent généralement le jeudi de 19h30 à 21h au gymnase de Saint-Didier-sous-Riverie.',
	},
} as const;

/** Liens de navigation principale (Header) */
export const navLinks = [
	{ href: '/', label: 'Accueil' },
	{ href: '/qui-sommes-nous', label: 'Qui sommes-nous?' },
	{ href: '/agenda', label: 'Agenda' },
	{ href: '/evenements', label: 'Historique' },
	{ href: '/contact', label: 'Contact' },
] as const;

/** Titre d’onglet : "Page | Chaboum" (ou nom seul sur l’accueil) */
export function pageTitle(page?: string): string {
	return page ? `${page} | ${site.name}` : site.name;
}
