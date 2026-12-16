// System UI texts (SK) and fixed page copy. Texts the owner edits live in the DB
// (see `SiteContent`); their defaults are in `defaults.ts`.

export type Photo = {
	src: string;
	alt: string;
	title: string;
	/** Responsive variants; with `width`/`height` the browser reserves the box before loading. */
	srcset?: string;
	sizes?: string;
	width?: number;
	height?: number;
};
export type Fact = { value: string; label: string };
export type Service = { name: string; description: string; spec: string };
export type NavItem = { text: string; href: string };

/** Company data for the public pages. Missing values are `null` and their links are hidden. */
export type CompanyInfo = {
	phone: { display: string; href: string } | null;
	email: string | null;
	serviceArea: string;
	/** Street and city as the owner typed it; used only in the structured data for search engines. */
	address: string | null;
	facebookUrl: string | null;
	instagramUrl: string | null;
};

/** Hero photo with its variants (`src` is the largest one) and the size for the reserved box. */
export type HeroImage = { src: string; srcset: string; width: number; height: number };

/**
 * Uploaded logo, hero photo and the two photos of the "O nás" page; `null` means the default
 * (from `static/`, or the gallery for the "O nás" photos) is used.
 */
export type Appearance = {
	logo: Logo | null;
	hero: HeroImage | null;
	about: [HeroImage | null, HeroImage | null];
};

/** A logo with its file size; `null` for logos stored before the size was kept. */
export type Logo = { src: string; width: number | null; height: number | null };

/** Logo used until the owner uploads one (`static/logo/graphicTransparent.png`, 478 x 318 px). */
export const DEFAULT_LOGO_SRC = '/logo/graphicTransparent.png';
export const DEFAULT_LOGO: Logo = { src: DEFAULT_LOGO_SRC, width: 478, height: 318 };

/** Owner-editable content of the public pages, as returned by the content module. */
export type SiteContent = {
	tagline: string;
	introText: string;
	aboutHtml: string;
	company: CompanyInfo;
	facts: Fact[];
	services: Service[];
	extras: string[];
};

export const ROUTES = {
	home: '/',
	about: '/o-nas',
	services: '/sluzby',
	gallery: '/galeria',
	contact: '/kontakt',
	privacy: '/ochrana-osobnych-udajov'
} as const;

export const NAV_ITEMS: NavItem[] = [
	{ text: 'Domov', href: ROUTES.home },
	{ text: 'O nás', href: ROUTES.about },
	{ text: 'Služby', href: ROUTES.services },
	{ text: 'Galéria', href: ROUTES.gallery },
	{ text: 'Kontakt', href: ROUTES.contact }
];

export const COMPANY = {
	name: 'BKS Obkladačské práce',
	shortName: 'BKS'
};

/** Who made the website, shown small in the footer legal line; `null` hides the credit. */
export const SITE_CREDIT: { name: string; href: string } | null = {
	name: 'zilka-tomas.com',
	href: 'https://www.zilka-tomas.com/'
};

export const UI_TEXT = {
	cta: {
		primary: 'Nezáväzná cenová ponuka',
		primaryShort: 'Cenová ponuka',
		call: 'Zavolať',
		viewWork: 'Pozrieť prácu',
		galleryAll: 'Celá galéria',
		servicesAll: 'Všetky služby',
		aboutMore: 'Viac o nás'
	},
	hero: {
		/** Eyebrow above the home h1, after the company short name. */
		eyebrow: 'Obkladačské práce',
		/** Caption and alt of the hero photo the owner uploaded (the owner writes no description). */
		uploadedTitle: 'Naša práca',
		uploadedAlt: 'Ukážka práce firmy BKS Obkladačské práce: obklad v kúpeľni alebo v kuchyni'
	},
	nav: {
		label: 'Hlavná navigácia',
		home: 'BKS, domov',
		openMenu: 'Otvoriť menu',
		closeMenu: 'Zavrieť menu',
		menu: 'Menu',
		close: 'Zavrieť'
	},
	footer: {
		/** Large closing sentence of the footer where a page has no sentence of its own (home). */
		title: 'Povedzte nám, čo plánujete',
		/** One closing sentence per page, by path. */
		closing: {
			[ROUTES.services]: 'Poradíme s výberom obkladu aj postupu prác.',
			[ROUTES.about]: 'Dohodnite si obhliadku, radi sa zoznámime.'
		} as Record<string, string>,
		areaPrefix: 'Pôsobíme:',
		privacy: 'Ochrana osobných údajov',
		/** Before the developer's name in the legal line: "Developed by: <name>". */
		creditPrefix: 'Developed by:'
	},
	social: {
		facebook: 'Facebook',
		instagram: 'Instagram'
	},
	lightbox: {
		label: 'Prehliadač fotiek',
		close: 'Zavrieť',
		previous: 'Predchádzajúca fotka',
		next: 'Ďalšia fotka',
		/** "3 / 12" */
		position: (current: number, total: number) => `${current} / ${total}`,
		/** Accessible name of a tile that opens the lightbox. */
		open: (alt: string) => `Zväčšiť fotku: ${alt}`
	},
	collageLabel: 'Výber z našej práce',
	siteTitleSuffix: 'BKS Obkladačské práce'
};

/** Texts of the public gallery wall (photos from the DB). */
export const GALLERY_TEXT = {
	/** Alt of a photo the owner did not describe. */
	fallbackAlt: 'Obkladačská práca BKS',
	/** `sizes` of a normal wall tile: 4 columns from 900 px, 2 on a phone. */
	sizes: '(min-width: 900px) 25vw, 50vw',
	/** `sizes` of a big wall tile: 2 columns wide from 900 px, the whole width on a phone. */
	sizesBig: '(min-width: 900px) 50vw, 100vw',
	more: 'Zobraziť ďalšie',
	moreLabel: 'Ďalšie fotky',
	empty: 'Fotky práve dopĺňame.',
	emptyContact: 'Napíšte nám',
	/** Card after the last photo of the wall. */
	similarProject: 'Máte podobný projekt?',
	captionTooLong: (max: number) => `Popis môže mať najviac ${max} znakov.`,
	photoNotFound: 'Táto fotka už v galérii nie je. Obnovte stránku.'
};

export const PHOTOS: Photo[] = [
	{
		src: '/koncept/17.webp',
		title: 'Kúpeľňa v betónovom dizajne',
		alt: 'Kúpeľňa s veľkoformátovým obkladom v betónovom dizajne a sklenenou sprchovou stenou'
	},
	{
		src: '/koncept/18.webp',
		title: 'Sprcha s mramorom',
		alt: 'Sprcha s mramorovým obkladom a podlahovým žľabom'
	},
	{
		src: '/koncept/15.webp',
		title: 'Kúpeľňa s dreveným pultom',
		alt: 'Kúpeľňa s dreveným umývadlovým pultom a betónovou dlažbou'
	},
	{
		src: '/koncept/23.webp',
		title: 'Sprchový kút',
		alt: 'Sprchový kút s antracitovým obkladom a dekoratívnou dlažbou'
	},
	{
		src: '/koncept/13.webp',
		title: 'WC s tmavou stenou',
		alt: 'WC s lesklým obkladom a tmavou stenou za závesným WC'
	},
	{
		src: '/koncept/22.webp',
		title: 'Chodba vo veľkoformáte',
		alt: 'Chodba s veľkoformátovou lesklou dlažbou'
	},
	{
		src: '/koncept/12.webp',
		title: 'Sprcha s 3D obkladom',
		alt: 'Sprcha so štruktúrovaným 3D obkladom'
	},
	{
		src: '/koncept/3.webp',
		title: 'Mramorový veľkoformát',
		alt: 'Veľkoformátový obklad v imitácii mramoru počas realizácie'
	}
];

/**
 * Photo tile of the service wall on the home page (first service, tiles). A fixed photo of the
 * firm's own work; it is not the default hero photo, so the two never repeat on one page.
 */
export const SERVICES_PHOTO = {
	...PHOTOS[1],
	width: 800,
	height: 1067,
	/** Crop on the marble wall and the shower in a landscape tile. */
	position: '45% 40%'
};

/**
 * Image of shared links until the owner uploads a hero or gallery photo. The full-size JPEG, not
 * the small WebP of the page: share previews want the larger and more widely supported file.
 */
export const DEFAULT_SHARE_IMAGE = {
	src: '/koncept/17.jpg',
	width: 1050,
	height: 1400,
	alt: PHOTOS[0].alt
};

// `seoTitle` and `description` are for search results and shared links (see `SeoHead`),
// with a local focus on Bratislava; `title` is the visible page heading.
export const PAGES = {
	home: {
		title: 'Obkladačské práce Bratislava a okolie',
		seoTitle: 'Obkladačské práce Bratislava a okolie',
		description:
			'Obklady a dlažby v Bratislave a okolí: kúpeľne, WC, sprchy aj veľkoformát do 160×320 cm. 25 rokov praxe a nezáväzná cenová ponuka.',
		servicesHeading: 'Čo robíme',
		workHeading: 'Ukážka práce'
	},
	about: {
		title: 'O nás',
		seoTitle: 'O nás: obkladačská partia s 25-ročnou praxou',
		description:
			'Obkladačská partia s 25 rokmi praxe, najmä v Bratislave a na západnom a strednom Slovensku. Rovné škáry, presné rezy a kontakt s vami od obhliadky po odovzdanie.',
		heading: 'Robíme tak, ako by sme robili doma',
		/** How a job goes, in three steps (fixed texts, built only from facts already on the site). */
		process: {
			heading: 'Ako pracujeme',
			steps: [
				{
					title: 'Obhliadka a cenová ponuka',
					text: 'Dohodneme si obhliadku a pripravíme kompletnú cenovú ponuku. Je nezáväzná a zadarmo.'
				},
				{
					title: 'Výber materiálu',
					text: 'Poradíme s výberom obkladu a dlažby a vybavíme ho so zľavou 30–40 % u našich dodávateľov.'
				},
				{
					title: 'Práca a odovzdanie',
					text: 'Rovné škáry, presné rezy a čisté hrany. S vami sme v kontakte až po odovzdanie.'
				}
			]
		}
	},
	services: {
		title: 'Služby',
		seoTitle: 'Služby: obklady, dlažby a kúpeľne v Bratislave',
		description:
			'Obklady, dlažby, veľkoformát a rekonštrukcie kúpeľní a WC v Bratislave a okolí. Od búracích prác po poslednú škáru.',
		lead: 'Od búracích prác po poslednú škáru. Jedna partia, jeden termín.',
		listHeading: 'Čo robíme',
		extrasHeading: 'Zabezpečíme aj'
	},
	gallery: {
		title: 'Galéria',
		seoTitle: 'Galéria: hotové kúpeľne a obklady v Bratislave',
		description: 'Fotky kúpeľní, spŕch a podláh z našich zákaziek v Bratislave a okolí.',
		lead: 'Kúpeľne, sprchy a podlahy z našich zákaziek. Najnovšie hore.',
		listHeading: 'Všetky fotky'
	},
	contact: {
		title: 'Kontakt',
		seoTitle: 'Kontakt a cenová ponuka: obkladač Bratislava',
		description:
			'Napíšte nám alebo zavolajte. Dohodneme obhliadku a pošleme nezáväznú cenovú ponuku.',
		lead: 'Pošlite nám pár viet o tom, čo potrebujete. Ozveme sa a dohodneme obhliadku.'
	}
};

export const CONTACT_FORM = {
	fields: [
		{ id: 'name', label: 'Meno', type: 'text', required: true, autocomplete: 'name' },
		{ id: 'phone', label: 'Telefón', type: 'tel', required: true, autocomplete: 'tel' },
		{ id: 'email', label: 'E-mail', type: 'email', required: false, autocomplete: 'email' },
		{
			id: 'place',
			label: 'Lokalita',
			type: 'text',
			required: false,
			autocomplete: 'address-level2'
		}
	],
	message: 'Čo potrebujete',
	submit: 'Požiadať o cenovú ponuku'
} as const;

export const pageTitle = (title: string) => `${title} · ${UI_TEXT.siteTitleSuffix}`;
