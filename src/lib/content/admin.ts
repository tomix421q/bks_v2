// System UI texts (SK) of the administration.
import type { Component } from 'svelte';
import { Building2, Download, FileText, Images, Palette } from '@lucide/svelte';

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
};

/** Sections of the administration, named as in the glossary. */
export const ADMIN_SECTIONS = {
	gallery: {
		title: 'Galéria',
		description: 'Nahrať, opísať, pripnúť a zmazať fotky práce.',
		href: ADMIN_ROUTES.gallery,
		icon: Images
	},
	appearance: {
		title: 'Vzhľad',
		description: 'Logo a hlavná fotka úvodnej stránky.',
		href: ADMIN_ROUTES.appearance,
		icon: Palette
	},
	texts: {
		title: 'Texty a služby',
		description: 'Slogan, fakty, služby, doplnkové služby a text O nás.',
		href: ADMIN_ROUTES.texts,
		icon: FileText
	},
	company: {
		title: 'Kontakt a firma',
		description: 'Telefón, e-mail, IČO, pôsobnosť, sociálne siete a adresa pre dopyty.',
		href: ADMIN_ROUTES.company,
		icon: Building2
	},
	backup: {
		title: 'Záloha',
		description: 'Stiahnuť zálohu textov, služieb, firemných údajov a zoznamu fotiek.',
		href: ADMIN_ROUTES.backup,
		icon: Download
	}
} satisfies Record<string, AdminTile>;

/** Tiles of the Rozcestník, in this order. */
export const ADMIN_TILES: AdminTile[] = Object.values(ADMIN_SECTIONS);

export const ADMIN_TEXT = {
	title: 'Administrácia',
	viewSite: 'Zobraziť web',
	logout: 'Odhlásiť',
	close: 'Zavrieť',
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
	confirmDelete: 'Naozaj zmazať túto položku? Zmizne aj z webu.',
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
		lead: 'Prázdne pole použije predvolený text.',
		fields: [
			{ name: 'tagline', label: 'Slogan', hint: 'Hlavný nadpis úvodnej stránky.' },
			{ name: 'introText', label: 'Úvodný text', multiline: true }
		]
	},
	about: {
		heading: 'O nás',
		lead: 'Text stránky O nás. Odseky, tučné písmo, kurzíva, zoznamy a odkazy. Prázdny text použije predvolený.',
		label: 'Text stránky O nás'
	},
	lists: {
		facts: {
			heading: 'Fakty',
			lead: 'Výrazné číslo a krátky popis na úvodnej stránke, napr. „25+“ a „rokov skúseností“.',
			itemName: 'Fakt',
			addHeading: 'Nový fakt',
			fields: [
				{ name: 'value', label: 'Číslo', required: true },
				{ name: 'label', label: 'Popis', required: true }
			]
		},
		services: {
			heading: 'Služby',
			lead: 'Názov a jedna až dve vety. Zobrazujú sa na úvode a na stránke Služby.',
			itemName: 'Služba',
			addHeading: 'Nová služba',
			fields: [
				{ name: 'name', label: 'Názov', required: true },
				{ name: 'description', label: 'Popis', multiline: true, required: true },
				{
					name: 'spec',
					label: 'Parameter (nepovinné)',
					hint: 'Krátky údaj vpravo v zozname, napr. „do 160×320 cm“.'
				}
			]
		},
		extras: {
			heading: 'Doplnkové služby',
			lead: 'Čo vybavíte popri práci. Jednoduchý zoznam na stránke Služby.',
			itemName: 'Doplnková služba',
			addHeading: 'Nová doplnková služba',
			fields: [{ name: 'text', label: 'Text', required: true }]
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
	fileHint: 'JPEG, PNG alebo WebP, najviac 15 MB. Fotka sa sama otočí a zmenší.',
	missingFile: 'Vyberte súbor s obrázkom.',
	defaultNote: 'Zatiaľ sa používa predvolený obrázok.',
	logo: {
		heading: 'Logo',
		lead: 'Zobrazuje sa v hlavičke webu. Priehľadné pozadie ostane zachované.',
		previewAlt: 'Aktuálne logo'
	},
	hero: {
		heading: 'Hlavná fotka',
		lead: 'Veľká fotka na úvodnej stránke. Na webe sa zobrazuje orezaná na výšku, preto je najlepšia fotka s dôležitým motívom v strede.',
		previewAlt: 'Aktuálna hlavná fotka'
	}
};

/** Page „Galéria“ (upload and delete; caption and pinning come with ticket 08). */
export const ADMIN_GALLERY_PAGE = {
	uploadHeading: 'Pridať fotky',
	uploadLead:
		'Vyberte jednu alebo viac fotiek, aj priamo z mobilu. Nahrané fotky sa hneď zobrazia na webe.',
	fileLabel: 'Vybrať fotky',
	fileHint: 'JPEG, PNG, WebP alebo HEIC, každá najviac 15 MB. Fotky sa samy otočia a zmenšia.',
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
	cancel: 'Zrušiť',
	deleteConfirm: 'Naozaj zmazať? Fotka zmizne z webu aj z úložiska.',
	deleteConfirmYes: 'Áno, zmazať',
	photoGone: 'Táto fotka už v galérii nie je. Obnovte stránku.',
	caption: {
		label: 'Popis fotky',
		hint: 'Zobrazí sa pod fotkou na webe a číta ho aj čítačka obrazovky. Napr. „Kúpeľňa, Nitra“.',
		placeholder: 'Bez popisu'
	},
	pin: 'Pripnúť',
	unpin: 'Odopnúť',
	badgePinned: 'Pripnutá',
	badgeOnHome: 'Na úvode',
	pinnedHint: 'Pripnuté fotky sú v galérii prvé, ostatné idú od najnovšej. Na úvode je prvých 8.'
};

/** Page „Kontakt a firma“. */
export const ADMIN_COMPANY_PAGE = {
	lead: 'Údaje, ktoré návštevník vidí v pätičke a na stránke Kontakt. Prázdne pole sa na webe nezobrazí.',
	fields: [
		{ name: 'phone', label: 'Telefón', type: 'tel', autocomplete: 'tel' },
		{ name: 'email', label: 'Verejný e-mail', type: 'email', autocomplete: 'email' },
		{
			name: 'inquiryEmail',
			label: 'E-mail pre dopyty',
			type: 'email',
			hint: 'Sem chodia dopyty z kontaktného formulára. Na webe sa nezobrazuje.'
		},
		{ name: 'companyId', label: 'IČO', hint: 'Zatiaľ sa na webe nezobrazuje.' },
		{
			name: 'address',
			label: 'Adresa',
			autocomplete: 'street-address',
			hint: 'Zatiaľ sa na webe nezobrazuje.'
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
		lead: 'Jeden ZIP súbor so všetkým, čo ste na webe zadali, vrátane fotiek. Odporúčame ho stiahnuť pred väčšími zmenami a občas aj bez nich.',
		button: 'Stiahnuť zálohu',
		contentsHeading: 'Čo záloha obsahuje',
		contents: [
			'texty webu a text O nás',
			'služby, doplnkové služby a fakty',
			'firemné údaje a kontakty',
			'galéria vrátane všetkých fotiek, loga a hlavnej fotky'
		],
		photosNote:
			'Súbor môže mať niekoľko stoviek MB podľa počtu fotiek (300 až 500 fotiek je zhruba 150 až 350 MB), sťahovanie preto môže chvíľu trvať.'
	},
	restore: {
		heading: 'Ako zálohu obnoviť',
		lead: 'Obnovu robí správca servera, nerobí sa v administrácii. Nahradí sa tým všetko, čo je na webe teraz.',
		steps: [
			'V Coolify zastavte aplikáciu.',
			'Rozbaľte stiahnutý ZIP do volume /data: súbor bks.db a zložku uploads/ dajte na miesto pôvodných (tie si predtým odložte bokom).',
			'Spustite aplikáciu znova.'
		],
		moveHint:
			'Presun na nový server: v Coolify nasaďte aplikáciu z GitHubu s volume /data a premennými prostredia, potom urobte tieto tri kroky.'
	}
};
