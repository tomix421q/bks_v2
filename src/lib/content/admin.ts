// System UI texts (SK) of the administration.
import type { Component } from 'svelte';
import { Building2, ChartColumn, Download, FileText, Images, Palette } from '@lucide/svelte';

export const ADMIN_ROUTES = {
	home: '/admin',
	login: '/admin/login',
	gallery: '/admin/galeria',
	appearance: '/admin/vzhlad',
	texts: '/admin/texty',
	textsServices: '/admin/texty/sluzby',
	textsAbout: '/admin/texty/o-nas',
	company: '/admin/firma',
	backup: '/admin/zaloha'
} as const;

export type AdminTile = {
	title: string;
	description: string;
	href: string;
	icon: Component;
	/** Opens in a new tab (a page outside the administration). */
	external?: boolean;
};

/** Sections of the administration, named as in the glossary. */
export const ADMIN_SECTIONS = {
	gallery: {
		title: 'Galéria',
		description: 'Nahrať, opísať, pripnúť a zmazať fotky.',
		href: ADMIN_ROUTES.gallery,
		icon: Images
	},
	appearance: {
		title: 'Vzhľad',
		description: 'Logo a hlavná fotka.',
		href: ADMIN_ROUTES.appearance,
		icon: Palette
	},
	texts: {
		title: 'Texty a služby',
		description: 'Slogan, fakty, služby a O nás.',
		href: ADMIN_ROUTES.texts,
		icon: FileText
	},
	company: {
		title: 'Kontakt a firma',
		description: 'Telefón, e-mail, IČO, sociálne siete.',
		href: ADMIN_ROUTES.company,
		icon: Building2
	},
	backup: {
		title: 'Záloha',
		description: 'Stiahnuť zálohu všetkých údajov.',
		href: ADMIN_ROUTES.backup,
		icon: Download
	}
} satisfies Record<string, AdminTile>;

/** Tiles of the Rozcestník, in this order. */
export const ADMIN_TILES: AdminTile[] = Object.values(ADMIN_SECTIONS);

/** Tile with the visitor statistics; its `href` is the Umami share link from the environment. */
export const ADMIN_ANALYTICS_TILE: Omit<AdminTile, 'href'> = {
	title: 'Návštevnosť',
	description: 'Koľko ľudí navštívilo web (otvorí sa v novom okne).',
	icon: ChartColumn,
	external: true
};

export const ADMIN_TEXT = {
	title: 'Administrácia',
	viewSite: 'Zobraziť web',
	logout: 'Odhlásiť',
	close: 'Zavrieť',
	cancel: 'Zrušiť',
	backToHome: 'Späť na rozcestník',
	placeholder: 'Táto časť sa pripravuje.',
	save: { idle: 'Uložiť', saving: 'Ukladám…', saved: 'Uložené' },
	errors: {
		required: 'Vyplňte toto pole.',
		tooLong: (max: number) => `Najviac ${max} znakov.`,
		email: 'Zadajte e-mail v tvare meno@domena.sk.',
		phone: 'Zadajte telefón v tvare +421 905 123 456 alebo 0905 123 456.',
		companyId: 'IČO má 8 číslic.',
		unknownList: 'Neznámy zoznam.',
		missingItem: 'Chýba položka.',
		social: {
			facebook: 'Zadajte odkaz v tvare https://www.facebook.com/…',
			instagram: 'Zadajte odkaz v tvare https://www.instagram.com/…'
		}
	},
	login: {
		title: 'Prihlásenie',
		lead: 'Administrácia webu BKS Obkladačské práce.',
		password: 'Heslo',
		submit: 'Prihlásiť',
		invalid: 'Nesprávne heslo.',
		blocked: 'Príliš veľa pokusov. Skúste to znova o 10 minút.'
	}
};

export type AdminFieldText = {
	name: string;
	label: string;
	hint?: string;
	multiline?: boolean;
	required?: boolean;
	type?: 'text' | 'email' | 'tel' | 'url';
	autocomplete?: 'tel' | 'email' | 'street-address' | 'off';
	/** Spans the whole form width; other short fields sit two in a row from `sm`. */
	wide?: boolean;
};

/** The ordered lists of „Texty a služby“: Fakty, Služby, Doplnkové služby. */
export type AdminListKind = 'facts' | 'services' | 'extras';

export type AdminListText = {
	heading: string;
	lead: string;
	/** Heading of one item, for screen readers and the move/delete labels. */
	itemName: string;
	addHeading: string;
	fields: AdminFieldText[];
};

export const ADMIN_LIST_TEXT = {
	add: 'Pridať',
	moveUp: 'Posunúť vyššie',
	moveDown: 'Posunúť nižšie',
	delete: 'Zmazať',
	confirmDelete: 'Naozaj zmazať? Položka zmizne aj z webu.',
	confirmYes: 'Áno, zmazať',
	empty: 'Zatiaľ tu nič nie je. Pridajte prvú položku nižšie.'
};

/** Tabs of „Texty a služby“, one per public page the texts appear on. */
export const ADMIN_TEXTS_TABS = {
	label: 'Časti textov',
	tabs: [
		{ title: 'Úvod', href: ADMIN_ROUTES.texts },
		{ title: 'Služby', href: ADMIN_ROUTES.textsServices },
		{ title: 'O nás', href: ADMIN_ROUTES.textsAbout }
	]
};

/** Page „Texty a služby“. */
export const ADMIN_TEXTS_PAGE = {
	intro: {
		heading: 'Úvodná stránka',
		lead: 'Prázdne pole = predvolený text.',
		fields: [
			{ name: 'tagline', label: 'Slogan', hint: 'Hlavný nadpis úvodnej stránky.', wide: true },
			{ name: 'introText', label: 'Úvodný text', multiline: true }
		]
	},
	about: {
		heading: 'O nás',
		lead: 'Prázdny text = predvolený.',
		label: 'Text stránky O nás'
	},
	lists: {
		facts: {
			heading: 'Fakty',
			lead: 'Číslo a popis na úvode, napr. „25+“ a „rokov skúseností“.',
			itemName: 'Fakt',
			addHeading: 'Nový fakt',
			fields: [
				{ name: 'value', label: 'Číslo', required: true },
				{ name: 'label', label: 'Popis', required: true }
			]
		},
		services: {
			heading: 'Služby',
			lead: 'Názov a jedna až dve vety.',
			itemName: 'Služba',
			addHeading: 'Nová služba',
			fields: [
				{ name: 'name', label: 'Názov', required: true },
				{
					name: 'spec',
					label: 'Parameter (nepovinné)',
					hint: 'Napr. „do 160×320 cm“.'
				},
				{ name: 'description', label: 'Popis', multiline: true, required: true }
			]
		},
		extras: {
			heading: 'Doplnkové služby',
			lead: 'Čo vybavíte popri práci.',
			itemName: 'Doplnková služba',
			addHeading: 'Nová doplnková služba',
			fields: [{ name: 'text', label: 'Text', required: true, wide: true }]
		}
	}
} satisfies {
	intro: { heading: string; lead: string; fields: AdminFieldText[] };
	about: { heading: string; lead: string; label: string };
	lists: Record<AdminListKind, AdminListText>;
};

/** Page „Vzhľad“. */
export const ADMIN_APPEARANCE_PAGE = {
	fileLabel: 'Vybrať súbor',
	fileHint: 'JPEG, PNG alebo WebP, najviac 15 MB.',
	replace: 'Vybrať nový súbor',
	missingFile: 'Vyberte súbor s obrázkom.',
	defaultNote: 'Zatiaľ sa používa predvolený obrázok.',
	logo: {
		heading: 'Logo',
		lead: 'V hlavičke webu.',
		previewAlt: 'Aktuálne logo'
	},
	hero: {
		heading: 'Hlavná fotka',
		lead: 'Na úvode webu, orezaná na výšku. Motív dajte do stredu.',
		previewAlt: 'Aktuálna hlavná fotka'
	},
	aboutPhotos: [
		{
			heading: 'O nás: prvá fotka',
			lead: 'Vedľa textu na stránke O nás. Kým ju nenahráte, zobrazí sa fotka z galérie.',
			previewAlt: 'Aktuálna prvá fotka na stránke O nás'
		},
		{
			heading: 'O nás: druhá fotka',
			lead: 'Vedľa textu na stránke O nás, o kúsok nižšie než prvá. Kým ju nenahráte, zobrazí sa fotka z galérie.',
			previewAlt: 'Aktuálna druhá fotka na stránke O nás'
		}
	]
};

/** Page „Galéria“ (upload and delete; caption and pinning come with ticket 08). */
export const ADMIN_GALLERY_PAGE = {
	uploadHeading: 'Pridať fotky',
	uploadLead: 'Aj priamo z mobilu. Nahrané fotky sú hneď na webe.',
	fileLabel: 'Vybrať fotky',
	fileHint: 'JPEG, PNG, WebP alebo HEIC, každá najviac 15 MB.',
	selected: (n: number) =>
		n === 1 ? 'Vybraná 1 fotka' : n < 5 ? `Vybrané ${n} fotky` : `Vybraných ${n} fotiek`,
	submit: 'Nahrať fotky',
	uploading: 'Nahrávam…',
	missingFiles: 'Vyberte aspoň jednu fotku.',
	uploadFailed: 'Nahratie sa nepodarilo. Skúste to prosím znova.',
	progressLabel: 'Priebeh nahrávania',
	status: {
		waiting: 'Čaká',
		uploading: 'Nahráva sa',
		done: 'Hotovo',
		error: 'Chyba'
	},
	summary: (done: number, failed: number) =>
		failed ? `Nahrané: ${done}. Nepodarilo sa: ${failed}.` : `Nahrané: ${done}. Fotky sú na webe.`,
	listHeading: 'Fotky v galérii',
	empty: 'Galéria je zatiaľ prázdna. Nahrajte prvé fotky vyššie.',
	more: 'Zobraziť ďalšie',
	photoAlt: (n: number) => `Fotka ${n}`,
	delete: 'Zmazať',
	editCaption: 'Upraviť popis',
	select: 'Vybrať',
	selectCancel: 'Zrušiť výber',
	selectPhoto: (name: string) => `Vybrať: ${name}`,
	selectedCount: (n: number) => `Vybraté: ${n}`,
	selectHint: 'Ťuknite na fotky, ktoré chcete zmazať.',
	deleteSelected: 'Zmazať vybrané',
	deleteSelectedConfirm: (n: number | null) =>
		`Naozaj zmazať ${n === null ? 'vybrané fotky' : n === 1 ? '1 fotku' : n < 5 ? `${n} fotky` : `${n} fotiek`}? Zmiznú z webu aj z úložiska.`,
	deleteConfirm: 'Naozaj zmazať? Fotka zmizne z webu aj z úložiska.',
	deleteConfirmYes: 'Áno, zmazať',
	photoGone: 'Táto fotka už v galérii nie je. Obnovte stránku.',
	caption: {
		label: 'Popis fotky',
		hint: 'Napr. „Kúpeľňa, Nitra“. Číta ho aj čítačka obrazovky.',
		placeholder: 'Bez popisu'
	},
	pin: 'Pripnúť',
	unpin: 'Odopnúť',
	badgePinned: 'Pripnutá',
	badgeOnHome: 'Na úvode',
	pinnedHint:
		'Pripnuté fotky sú v galérii prvé, ostatné idú od najnovšej. Na úvode je prvých 8, štvrtá a piata fotka je aj na stránke O nás.'
};

/** Page „Kontakt a firma“. */
export const ADMIN_COMPANY_PAGE = {
	lead: 'Vidno v pätičke a na Kontakte. Prázdne pole sa nezobrazí.',
	fields: [
		{ name: 'phone', label: 'Telefón', type: 'tel', autocomplete: 'tel' },
		{ name: 'email', label: 'Verejný e-mail', type: 'email', autocomplete: 'email' },
		{
			name: 'inquiryEmail',
			label: 'E-mail pre dopyty',
			type: 'email',
			hint: 'Zobrazí sa v ochrane osobných údajov. Dopyty z formulára chodia na adresu nastavenú vo Formspree.'
		},
		{ name: 'companyId', label: 'IČO', hint: 'Zatiaľ sa na webe nezobrazuje.' },
		{
			name: 'address',
			label: 'Adresa',
			autocomplete: 'street-address',
			hint: 'Ulica, PSČ a mesto. Na webe sa nezobrazuje, vidia ju len vyhľadávače (Google).'
		},
		{
			name: 'serviceArea',
			label: 'Pôsobnosť',
			hint: 'Mestá a regióny, napr. „Bratislava, Senec, Pezinok“.'
		},
		{ name: 'facebookUrl', label: 'Facebook', type: 'url' },
		{ name: 'instagramUrl', label: 'Instagram', type: 'url' }
	]
} satisfies { lead: string; fields: AdminFieldText[] };

/** Page „Záloha“. */
export const ADMIN_BACKUP_PAGE = {
	fileHref: `${ADMIN_ROUTES.backup}/subor`,
	download: {
		heading: 'Stiahnuť zálohu',
		lead: 'Jeden ZIP so všetkým vrátane fotiek. Stiahnite ho pred väčšími zmenami.',
		button: 'Stiahnuť zálohu',
		contentsHeading: 'Čo záloha obsahuje',
		contents: [
			'texty webu a text O nás',
			'služby, doplnkové služby a fakty',
			'firemné údaje a kontakty',
			'galéria vrátane všetkých fotiek, loga a hlavnej fotky'
		],
		photosNote: 'Môže mať stovky MB (500 fotiek je asi 350 MB), sťahovanie chvíľu trvá.'
	},
	restore: {
		heading: 'Ako zálohu obnoviť',
		lead: 'Robí správca servera, nie administrácia. Nahradí sa všetko, čo je na webe teraz.',
		steps: [
			'V Coolify zastavte aplikáciu.',
			'Rozbaľte stiahnutý ZIP do volume /data: súbor bks.db a zložku uploads/ dajte na miesto pôvodných (tie si predtým odložte bokom).',
			'Spustite aplikáciu znova.'
		],
		moveHint:
			'Presun na nový server: v Coolify nasaďte aplikáciu z GitHubu s volume /data a premennými prostredia, potom urobte tieto tri kroky.'
	}
};
