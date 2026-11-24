// Default website texts (SK). Ticket 02 moves the owner-editable parts to the DB;
// these stay as fallbacks and as the seed source.

export type Photo = { src: string; alt: string; title: string };
export type Fact = { value: string; label: string };
export type Service = { name: string; text: string; spec: string };
export type NavItem = { text: string; href: string };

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
	shortName: 'BKS',
	// Placeholder: the real phone and e-mail come from company data in the admin (ticket 04).
	phone: '+421 900 000 000',
	phoneHref: 'tel:+421900000000',
	email: 'info@bks-obkladacskeprace.sk',
	area: 'Bratislava a okolie',
	social: [
		{ label: 'Facebook', href: 'https://www.facebook.com/' },
		{ label: 'Instagram', href: 'https://www.instagram.com/' }
	]
};

export const UI_TEXT = {
	cta: {
		primary: 'Nezáväzná cenová ponuka',
		primaryShort: 'Cenová ponuka',
		call: 'Zavolať',
		galleryAll: 'Celá galéria',
		aboutMore: 'Viac o nás'
	},
	nav: {
		label: 'Hlavná navigácia',
		home: 'BKS, domov',
		openMenu: 'Otvoriť menu',
		closeMenu: 'Zavrieť menu'
	},
	footer: {
		heading: 'Ozvite sa',
		areaPrefix: 'Pôsobíme:',
		privacy: 'Ochrana osobných údajov'
	},
	workGrid: {
		label: 'Zobrazenie fotiek',
		oneColumn: 'Jeden stĺpec s popisom',
		twoColumns: 'Dva stĺpce bez popisu'
	},
	collageLabel: 'Výber z našej práce',
	siteTitleSuffix: 'BKS Obkladačské práce'
};

export const PHOTOS: Photo[] = [
	{
		src: '/koncept/17.jpg',
		title: 'Kúpeľňa v betónovom dizajne',
		alt: 'Kúpeľňa s veľkoformátovým obkladom v betónovom dizajne a sklenenou sprchovou stenou'
	},
	{
		src: '/koncept/18.jpg',
		title: 'Sprcha s mramorom',
		alt: 'Sprcha s mramorovým obkladom a podlahovým žľabom'
	},
	{
		src: '/koncept/15.jpg',
		title: 'Kúpeľňa s dreveným pultom',
		alt: 'Kúpeľňa s dreveným umývadlovým pultom a betónovou dlažbou'
	},
	{
		src: '/koncept/23.jpg',
		title: 'Sprchový kút',
		alt: 'Sprchový kút s antracitovým obkladom a dekoratívnou dlažbou'
	},
	{
		src: '/koncept/13.jpg',
		title: 'WC s tmavou stenou',
		alt: 'WC s lesklým obkladom a tmavou stenou za závesným WC'
	},
	{
		src: '/koncept/22.jpg',
		title: 'Chodba vo veľkoformáte',
		alt: 'Chodba s veľkoformátovou lesklou dlažbou'
	},
	{
		src: '/koncept/12.jpg',
		title: 'Sprcha s 3D obkladom',
		alt: 'Sprcha so štruktúrovaným 3D obkladom'
	},
	{
		src: '/koncept/3.jpg',
		title: 'Mramorový veľkoformát',
		alt: 'Veľkoformátový obklad v imitácii mramoru počas realizácie'
	}
];

export const FACTS: Fact[] = [
	{ value: '25+', label: 'rokov skúseností s obkladom a dlažbou' },
	{ value: '30–40 %', label: 'zľava na materiál u našich dodávateľov' },
	{ value: '0 €', label: 'cenová ponuka aj obhliadka' },
	{ value: '160×320', label: 'cm, najväčší formát, ktorý položíme' }
];

export const SERVICES: Service[] = [
	{
		name: 'Obklady a dlažby',
		text: 'Klasické aj veľkoformátové, rektifikované aj s kalibrovanou hranou.',
		spec: 'do 160×320 cm'
	},
	{
		name: 'Rekonštrukcie bytov a domov',
		text: 'Kúpeľňa, WC aj kuchyňa od búrania po odovzdanie.',
		spec: 'na kľúč'
	},
	{
		name: 'Jolly hrany',
		text: 'Rohy obkladu rezané pod uhlom namiesto plastových líšt.',
		spec: '45°'
	},
	{
		name: 'Exteriérové dlažby na terče',
		text: 'Terasy a balkóny bez lepidla, s odtokom vody pod dlažbou.',
		spec: 'dlažba 2 cm'
	},
	{
		name: 'Montáž sanity',
		text: 'Závesné WC, sprchové žľaby, batérie a umývadlá.',
		spec: 'vrátane osadenia'
	},
	{
		name: 'Murárske práce a sadrokartóny',
		text: 'Predsteny, niky do sprchy, vyrovnanie podkladu a maľovanie.',
		spec: 'príprava podkladu'
	},
	{
		name: 'Realizácia krbov',
		text: 'Obklad krbu a okolia veľkoformátom alebo kameňom.',
		spec: 'obklad a murovanie'
	}
];

export const EXTRAS: string[] = [
	'Dovoz materiálu na stavbu',
	'Materiál so zľavou 30–40 %',
	'Poradenstvo pri výbere obkladu a dlažby',
	'Vodoinštalatéra, elektrikára a ďalších remeselníkov'
];

export const PAGES = {
	home: {
		title: 'Obkladačské práce Bratislava a okolie',
		slogan: 'Obkladačské práce aj pre tých najnáročnejších.',
		lead: 'Kúpeľne, WC a celé byty v Bratislave a okolí. Obklad a dlažbu kladieme 25 rokov, vrátane veľkoformátu do 160×320 cm.',
		servicesHeading: 'Čo robíme',
		workHeading: 'Ukážka práce',
		workLead: 'Fotky priamo z našich zákaziek, bez fotobanky.',
		whyLabel: 'Prečo my'
	},
	about: {
		title: 'O nás',
		heading: 'Robíme tak, ako by sme robili doma',
		paragraphs: [
			'Každú zákazku robíme s citom pre detail: rovné škáry, presné rezy a čisté hrany pri každom kuse dlažby.',
			'S majiteľom sme v kontakte od obhliadky po odovzdanie. Poradíme s výberom materiálu a vybavíme ho za rozumné ceny.'
		]
	},
	services: {
		title: 'Služby',
		lead: 'Od búracích prác po poslednú škáru. Jedna partia, jeden termín.',
		listHeading: 'Čo robíme',
		extrasHeading: 'Vybavíme aj'
	},
	gallery: {
		title: 'Galéria',
		lead: 'Kúpeľne, sprchy a podlahy z našich zákaziek. Najnovšie hore.',
		listHeading: 'Všetky fotky'
	},
	contact: {
		title: 'Kontakt',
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
	consent: 'Súhlasím so spracovaním osobných údajov na účel odpovede na dopyt.',
	submit: 'Odoslať dopyt'
} as const;

export const pageTitle = (title: string) => `${title} · ${UI_TEXT.siteTitleSuffix}`;
