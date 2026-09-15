# Guide de maintenance — Site Chaboum

Documentation pour faire évoluer et maintenir le site vitrine de **Chaboum** (batucada, association Sous le Chêne).

---

## Table des matières

1. [Vue d’ensemble](#1-vue-densemble)
2. [Technologies utilisées](#2-technologies-utilisées)
3. [Structure du projet](#3-structure-du-projet)
4. [Démarrer en local](#4-démarrer-en-local)
5. [Fichier central `site.ts`](#5-fichier-central-sitets)
6. [Variables d’environnement](#6-variables-denvironnement)
7. [Changer les photos d’accueil](#7-changer-les-photos-daccueil)
8. [Page Qui sommes-nous (galerie)](#8-page-qui-sommes-nous-galerie)
9. [Agenda (prestations + répétitions)](#9-agenda-prestations--répétitions)
10. [Vidéos YouTube (accueil)](#9bis-vidéos-youtube-accueil)
11. [Formulaire de contact](#10-formulaire-de-contact)
12. [Réseaux sociaux](#11-réseaux-sociaux)
13. [SEO (sitemap, robots, titres)](#12-seo-sitemap-robots-titres)
14. [Build, Git et déploiement Vercel](#13-build-git-et-déploiement-vercel)
15. [Checklist de maintenance courante](#14-checklist-de-maintenance-courante)
16. [Problèmes fréquents](#15-problèmes-fréquents)

---

## 1. Vue d’ensemble

Site vitrine pour **Chaboum**, troupe de batucada basée à Chabanière (Rhône), activité de l’association **Sous le Chêne**.

### Pages

| URL | Rôle |
|-----|------|
| `/` | Accueil |
| `/qui-sommes-nous` | Présentation + galerie photos |
| `/agenda` | Événements à venir (`.ics` locaux et/ou calendrier distant) |
| `/contact` | Coordonnées + formulaire |

L’ancienne URL `/association` redirige vers `/qui-sommes-nous`.

### Principe important

- **Événements** → fichiers `.ics` dans `src/data/calendar/` et/ou URL iCal distante
- **Textes généraux** → surtout `src/data/site.ts`

---

## 2. Technologies utilisées

| Techno | Rôle |
|--------|------|
| **Astro** (~7) | Framework principal (pages HTML statiques) |
| **TypeScript** | Typage (schemas, configs) |
| **Tailwind CSS** (v4) | Styles (classes utilitaires) |
| **React** | *Non utilisé pour l’instant* (prévu seulement si besoin d’interactivité complexe) |
| **node-ical** | Lecture du calendrier Google (fichier `.ics`) |
| **@astrojs/sitemap** | Génération du sitemap SEO |
| **FormSubmit** | Envoi des e-mails du formulaire de contact |
| **Vercel** (cible) | Hébergement / déploiement |

### Commandes npm

```bash
npm run dev      # serveur local → http://localhost:4321
npm run build    # génère le site dans dist/
npm run preview  # prévisualise le build local
```

**Node.js** requis : `>= 22.12.0` (voir `package.json`).

---

## 3. Structure du projet

```text
src/
├── assets/
│   ├── hero/           # Photos accueil + galerie Qui sommes-nous
│   ├── logos/          # Logos Chaboum / Sous le Chêne
│   └── icons/          # Icônes (ex. Instagram)
├── components/         # Header, Footer, formulaires, galeries…
├── data/
│   ├── site.ts         # Infos générales du site (à éditer souvent)
│   └── calendar/
│       ├── prestations/  # .ics sorties / animations
│       └── repetitions/  # .ics répétitions (calendrier seulement)
├── layouts/            # Layout HTML commun (SEO, header, footer)
├── lib/                # Helpers (calendrier)
├── pages/              # Une page = une URL
└── styles/global.css   # Thème Tailwind (couleurs, polices)

.env.example            # Modèle des variables d’environnement
.env                    # Secrets locaux (NE PAS COMMITTER)
```

---

## 4. Démarrer en local

```bash
cd /home/web/asso
cp .env.example .env   # une seule fois, puis remplir les valeurs
npm install            # si besoin
npm run dev
```

Ouvrir : [http://localhost:4321](http://localhost:4321)

Pour redémarrer : `Ctrl + C` puis `npm run dev`.

---

## 5. Fichier central `site.ts`

Fichier : `src/data/site.ts`

Tu peux y modifier sans toucher aux pages :

- Nom, slogan, description SEO
- Adresse, répétitions, association
- Textes accueil (`home`) et Qui sommes-nous (`about`)
- E-mail / téléphone de contact
- Liens réseaux sociaux
- Nombre de mois de l’agenda (`agenda.monthsAhead`)

Exemple :

```ts
agenda: {
  monthsAhead: 12, // 3, 6, 12…
},
contact: {
  email: 'raquel.navega@gmail.com',
  phone: '',
  intro: '…',
},
```

Après modification : recharger le navigateur (en `npm run dev`).

---

## 6. Variables d’environnement

Fichier local : `.env` (copié depuis `.env.example`)

| Variable | Utilité |
|----------|---------|
| `SITE` | URL publique du site (sitemap, Open Graph, canonical). Ex. `https://chaboum.fr` |
| `GOOGLE_CALENDAR_ICAL_URL` | URL iCal distante (optionnelle si tu utilises seulement des `.ics` locaux) |

**Ne jamais committer `.env`.**  
Committer `.env.example` (sans secrets) est OK.

Sur **Vercel** : Project → Settings → Environment Variables → ajouter les mêmes clés.

---

## 7. Changer les photos d’accueil

### Photo du hero (grande image à droite)

1. Place ta photo dans `src/assets/hero/`  
   Exemple actuel : `image-accueil-1.jpg`
2. Ouvre `src/pages/index.astro`
3. Change l’import :

```ts
import heroImage from '../assets/hero/image-accueil-1.jpg';
```

### Galerie « Qui sommes-nous »

Les 3 photos sont aussi dans `src/assets/hero/` et listées dans `src/pages/qui-sommes-nous.astro` (`troupePhotos`).

Pour ajouter / retirer une photo : modifier ce tableau et les imports.

### Formats conseillés

| Usage | Ratio | Taille export |
|--------|--------|----------------|
| Accueil (hero) | paysage ~4:3 | ~1600×1200 |
| Galerie Qui sommes-nous | 4:3 | ~1600×1200 |
| Logo | plutôt carré | ~800×800 |

JPG qualité ~80–85 %. Astro optimise ensuite (WebP, etc.).

---

## 8. Page Qui sommes-nous (galerie)

- Textes : `site.about` dans `src/data/site.ts`
- Photos : carrousel via le composant `EventGallery.astro`
- URL : `/qui-sommes-nous`

Le carrousel gère flèches, points, swipe et clavier.

---

## 9. Agenda (prestations + répétitions)

### Principe

Au build, Astro lit des fichiers **iCal** (`.ics`) avec `node-ical` (`src/lib/calendar.ts`).

Deux dossiers locaux (sources principales) :

| Type | Dossier | Sur le calendrier | Liste en bas |
|------|---------|-------------------|--------------|
| **Prestations** | `src/data/calendar/prestations/` | Teal | Oui |
| **Répétitions** | `src/data/calendar/repetitions/` | Orange | Non (info générale + calendrier) |

Optionnelle : `GOOGLE_CALENDAR_ICAL_URL` dans `.env` — événements traités comme **prestations**.

### Ajouter / modifier une prestation

1. Crée ou édite un fichier `.ics` dans `src/data/calendar/prestations/`
2. Rebuild / redéploie

### Ajouter / modifier une répétition

1. Crée ou édite un fichier `.ics` dans `src/data/calendar/repetitions/`
2. Rebuild / redéploie

Les répétitions apparaissent en **orange** sur le calendrier. L’horaire habituel reste aussi décrit via `site.rehearsals` dans `site.ts`.

Exemple minimal :

```ics
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Chaboum//Agenda//FR
BEGIN:VEVENT
UID:sortie-2026-06-21@chaboum
DTSTART;VALUE=DATE:20260621
DTEND;VALUE=DATE:20260622
SUMMARY:Fête de la musique
LOCATION:Saint-Didier-sous-Riverie
DESCRIPTION:Prestation de la bateria
END:VEVENT
END:VCALENDAR
```

Tu peux mettre **plusieurs** fichiers `.ics` dans chaque dossier : ils sont fusionnés.

### Affichage

- Page `/agenda` : calendrier bicolore + rappel répétitions + **liste des prestations**
- Accueil : « Prochain événement » = prochaine **prestation**
- Nombre de mois : `site.agenda.monthsAhead` dans `site.ts`

### Important

Les dates ne se mettent à jour **qu’au build / déploiement**.  
Après un ajout ou une modification de `.ics` → **redéployer** (ou rebuild local).

---

## 9bis. Vidéos YouTube (accueil)

### Où

Dans `src/data/site.ts` → `site.videos` :

```ts
videos: {
  title: 'La troupe en action',
  lead: '…',
  items: [
    { id: 'pCPGVMY9GPw', title: 'Titre affiché' },
    // ajoute d’autres… id = partie après youtu.be/
  ],
},
```

### Affichage

- Section **juste sous le hero** sur l’accueil (mise en avant)
- 1ᵉ vidéo en grand, les suivantes en grille
- Clic → lecture YouTube (pas de chargement iframe avant le clic)

---

## 10. Formulaire de contact

### Ce qui est utilisé

| Élément | Détail |
|---------|--------|
| Page | `/contact` → `src/pages/contact.astro` |
| Composant | `src/components/ContactForm.astro` |
| Validation | JavaScript côté navigateur (nom, e-mail, message) |
| Envoi | **FormSubmit** (`https://formsubmit.co/ajax/…`) |
| Destination | `site.contact.email` (actuellement `raquel.navega@gmail.com`) |

Pas de serveur mail Astro dédié : FormSubmit reçoit le POST et envoie l’e-mail.

### Configurer / changer l’adresse

Dans `src/data/site.ts` :

```ts
contact: {
  email: 'nouvelle-adresse@exemple.fr',
  phone: '', // optionnel, affiché s’il est rempli
  intro: '…',
},
```

### Première activation FormSubmit

1. Envoyer un message de test via `/contact`
2. Ouvrir la boîte mail de destination (et les spams)
3. Cliquer le lien **FormSubmit** pour activer l’adresse
4. Les envois suivants arrivent normalement

Sans cette confirmation, les messages peuvent ne pas être livrés.

### Champs du formulaire

- Nom (obligatoire, min. 2 caractères)
- E-mail (obligatoire, format valide)
- Sujet (optionnel)
- Message (obligatoire, min. 10 caractères)
- Honeypot anti-spam (caché)

---

## 11. Réseaux sociaux

Dans `src/data/site.ts` → `socialLinks` :

```ts
socialLinks: [
  { label: 'Facebook', href: '' },
  { label: 'Instagram', href: 'https://www.instagram.com/chaboumbatuc/' },
  { label: 'YouTube', href: '' },
],
```

- `href` vide → le lien **n’apparaît pas**
- Affichage : footer, accueil (« Suivre Chaboum »), contact
- Icône Instagram : `src/assets/icons/` (actuellement un PNG officiel)

---

## 12. SEO (sitemap, robots, titres)

- Titres / meta descriptions : layout `src/layouts/Layout.astro` + props `title` / `description` des pages
- Sitemap : `@astrojs/sitemap` (généré au build si `SITE` est défini)
- `robots.txt` : `src/pages/robots.txt.ts` (pointe vers le sitemap)

Pour tester localement :

```bash
SITE=https://chaboum.example.fr npm run build
```

Vérifier `dist/sitemap-index.xml`, `dist/sitemap-0.xml`, `dist/robots.txt`.

Avant la mise en production réelle, mettre l’URL finale dans `SITE` (`.env` + Vercel).

---

## 13. Build, Git et déploiement Vercel

### Build local

```bash
npm run build
npm run preview
```

Le résultat est dans `dist/` (ne pas éditer à la main, ne pas committer).

### Git — à committer / à ne pas committer

| Committer | Ne pas committer |
|-----------|------------------|
| `src/`, `package.json`, `package-lock.json` | `.env` |
| `astro.config.mjs`, `.env.example` | `node_modules/`, `dist/` |
| Contenu Markdown + images assets | Secrets / clés |

Exemple de commit :

```bash
git add -A
git status   # vérifier qu’il n’y a pas .env
git commit -m "Update site content"
git push
```

### Vercel

1. Connecter le dépôt GitHub
2. Ajouter les variables d’environnement : `SITE`, `GOOGLE_CALENDAR_ICAL_URL`
3. Build command : `npm run build`
4. Output : `dist`

Chaque push sur la branche de prod déclenche un nouveau déploiement (= nouvel agenda figé depuis les `.ics` / l’URL iCal).

---

## 14. Checklist de maintenance courante

### Changer un texte (adresse, slogan, horaires…)

1. Éditer `src/data/site.ts`
2. Tester en local
3. Commit + push

### Ajouter une date

1. Prestation → `src/data/calendar/prestations/*.ics`
2. Répétition → `src/data/calendar/repetitions/*.ics`
3. Redéployer le site (ou rebuild)

### Changer la photo d’accueil

1. Remplacer / ajouter le fichier dans `src/assets/hero/`
2. Mettre à jour l’import dans `src/pages/index.astro`
3. Commit + push

### Changer l’e-mail de contact

1. Modifier `site.contact.email`
2. Si nouvelle adresse FormSubmit → refaire l’activation par e-mail
3. Commit + push

---

## 15. Problèmes fréquents

| Symptôme | Piste |
|----------|--------|
| Agenda vide / message « aucune source » | Ajouter un `.ics` dans `src/data/calendar/` et/ou `GOOGLE_CALENDAR_ICAL_URL`, puis relancer |
| Nouvel événement invisible en prod | Redéployer (contenu figé au build) |
| Formulaire : pas d’e-mail reçu | Spam + lien d’activation FormSubmit |
| Sitemap manquant / warning au build | Définir `SITE` dans l’environnement |
| Styles Tailwind absents | Vérifier `src/styles/global.css` importé dans le layout |

---

## Fichiers « à connaître en priorité »

| Fichier | Pourquoi |
|---------|----------|
| `src/data/site.ts` | Contenu général, contact, réseaux, agenda |
| `src/data/calendar/prestations/` | Fichiers `.ics` des prestations |
| `src/data/calendar/repetitions/` | Fichiers `.ics` des répétitions |
| `.env` / `.env.example` | URL iCal distante + URL du site |
| `src/assets/hero/` | Photos accueil / galerie troupe |
| `src/pages/index.astro` | Photo hero |
| `src/components/ContactForm.astro` | Formulaire |
| `src/lib/calendar.ts` | Logique agenda (local + distant) |

---

*Document généré pour le projet Chaboum — à mettre à jour si l’architecture évolue (CMS, vidéos, nouvel hébergeur, etc.).*
