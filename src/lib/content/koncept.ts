// Shared real content for the static homepage concepts (/koncept/a|b|c).
// Temporary: once a concept is chosen, this moves to the DB / final content files.

export type Photo = { src: string; alt: string; title?: string };
export type Fact = { value: string; label: string };
export type Service = { name: string; text: string; spec: string };

export const KONCEPT_CONTENT = {
	slogan: 'Obkladačské práce aj pre tých najnáročnejších.',
	lead: 'Kúpeľne, WC a celé byty v Bratislave a okolí. Obklad a dlažbu kladieme 25 rokov, vrátane veľkoformátu do 160×320 cm.',
	cta: {
		primary: 'Nezáväzná cenová ponuka',
		primaryShort: 'Cenová ponuka',
		gallery: 'Pozrieť galériu',
		galleryAll: 'Celá galéria',
		call: 'Zavolať',
		href: '/koncept/d/kontakt',
		galleryHref: '/koncept/d/galeria'
	},
	contact: {
		// Placeholder: real phone and e-mail come from company data in the admin.
		phone: '+421 900 000 000',
		phoneHref: 'tel:+421900000000',
		email: 'info@bks-obkladacskeprace.sk',
		area: 'Bratislava a okolie'
	},
	facts: [
		{ value: '25+', label: 'rokov skúseností s obkladom a dlažbou' },
		{ value: '30–40 %', label: 'zľava na materiál u našich dodávateľov' },
		{ value: '0 €', label: 'cenová ponuka aj obhliadka' },
		{ value: '160×320', label: 'cm, najväčší formát, ktorý položíme' }
	] satisfies Fact[],
	workHeading: 'Ukážka práce',
	workLead: 'Fotky priamo z našich zákaziek, bez fotobanky.',
	photos: [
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
	] satisfies Photo[],
	servicesHeading: 'Čo robíme',
	servicesLead: 'Od búracích prác po poslednú škáru. Jedna partia, jeden termín.',
	services: [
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
	] satisfies Service[],
	extrasHeading: 'Vybavíme aj',
	extras: [
		'Dovoz materiálu na stavbu',
		'Materiál so zľavou 30–40 %',
		'Poradenstvo pri výbere obkladu a dlažby',
		'Vodoinštalatéra, elektrikára a ďalších remeselníkov'
	],
	approachHeading: 'Robíme tak, ako by sme robili doma',
	approach: [
		'Každú zákazku robíme s citom pre detail: rovné škáry, presné rezy a čisté hrany pri každom kuse dlažby.',
		'S majiteľom sme v kontakte od obhliadky po odovzdanie. Poradíme s výberom materiálu a vybavíme ho za rozumné ceny.'
	],
	process: [
		{ title: 'Obhliadka', text: 'Prídeme, zameriame a prejdeme vaše predstavy.' },
		{ title: 'Cenová ponuka', text: 'Kompletná a zdarma, vrátane materiálu.' },
		{ title: 'Realizácia', text: 'Jedna partia od podkladu po škáru.' },
		{ title: 'Odovzdanie', text: 'Upratané a pripravené na používanie.' }
	],
	ctaBand: {
		heading: 'Plánujete kúpeľňu alebo rekonštrukciu?',
		text: 'Pošlite nám pár viet o tom, čo potrebujete. Ozveme sa a dohodneme obhliadku.'
	},
	footer: {
		social: [
			{ label: 'Facebook', href: 'https://www.facebook.com/' },
			{ label: 'Instagram', href: 'https://www.instagram.com/' }
		],
		privacy: 'Ochrana osobných údajov',
		company: 'BKS Obkladačské práce'
	}
};
