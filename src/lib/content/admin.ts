// System UI texts (SK) of the administration.
import type { Component } from 'svelte';
import { Building2, Download, FileText, Images, Palette } from '@lucide/svelte';

export const ADMIN_ROUTES = {
	home: '/admin',
	login: '/admin/login',
	gallery: '/admin/galeria',
	appearance: '/admin/vzhlad',
	texts: '/admin/texty',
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
	login: {
		title: 'Prihlásenie',
		lead: 'Administrácia webu BKS Obkladačské práce.',
		password: 'Heslo',
		submit: 'Prihlásiť',
		invalid: 'Nesprávne heslo.',
		blocked: 'Príliš veľa pokusov. Skúste to znova o 10 minút.'
	}
};
