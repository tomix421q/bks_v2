// Draft privacy notice for the contact form (SK). A draft, to be checked by the owner or a lawyer
// before launch. Company data comes from the company details in the admin.

export type PrivacyController = {
	name: string;
	address: string;
	companyId: string;
	email: string;
	phone: string;
};

export type PrivacySection = { heading: string; paragraphs: string[]; list?: string[] };

export const PRIVACY_PAGE = {
	title: 'Ochrana osobných údajov',
	description:
		'Aké osobné údaje spracúvame cez kontaktný formulár, na aký účel, ako dlho a aké máte práva.',
	lead: 'Tu sa dozviete, čo sa stane s údajmi, ktoré nám pošlete cez kontaktný formulár.',
	sections: (c: PrivacyController): PrivacySection[] => [
		{
			heading: 'Kto údaje spracúva',
			paragraphs: [
				[
					`Prevádzkovateľom je ${c.name}`,
					c.address && `so sídlom ${c.address}`,
					c.companyId && `IČO ${c.companyId}`
				]
					.filter(Boolean)
					.join(', ') + '.',
				'Na otázky k osobným údajom nám môžete napísať alebo zavolať na kontakty uvedené nižšie.'
			]
		},
		{
			heading: 'Aké údaje spracúvame',
			paragraphs: ['Iba to, čo do formulára sami napíšete:'],
			list: [
				'meno a telefónne číslo (povinné),',
				'e-mail a lokalitu (nepovinné),',
				'text správy,',
				'IP adresu, ktorú krátko držíme v pamäti servera len na obmedzenie zneužitia formulára (najviac 5 dopytov za hodinu). Nikam sa neukladá trvalo.'
			]
		},
		{
			heading: 'Prečo ich spracúvame a na akom základe',
			paragraphs: [
				'Údaje použijeme na jediný účel: aby sme vám odpovedali na dopyt a dohodli obhliadku alebo cenovú ponuku.',
				'Právnym základom je vykonanie opatrení pred uzavretím zmluvy na vašu žiadosť a váš súhlas, ktorý udeľujete zaškrtnutím políčka pri odoslaní formulára. Súhlas môžete kedykoľvek odvolať.'
			]
		},
		{
			heading: 'Ako dlho ich uchovávame',
			paragraphs: [
				'Web dopyt nikde neukladá, žiadna databáza dopytov neexistuje. Správa sa odošle e-mailom a zostane v schránke majiteľa.',
				'Ak sa nedohodneme na spolupráci, e-mail s dopytom vymažeme najneskôr do 12 mesiacov. Ak áno, údaje uchovávame po dobu, ktorú vyžadujú zákony (napríklad účtovníctvo).'
			]
		},
		{
			heading: 'Komu ich sprístupňujeme',
			paragraphs: [
				'E-mail s dopytom doručuje sprostredkovateľ Formspree (Formspree, Inc., USA) v našom mene. Údaje ďalej nepredávame a neposkytujeme tretím stranám na marketing.',
				'Pri prenose do USA sa spolieha na štandardné zmluvné doložky Európskej komisie.'
			]
		},
		{
			heading: 'Vaše práva',
			paragraphs: ['Máte právo:'],
			list: [
				'vedieť, aké údaje o vás spracúvame, a získať ich kópiu,',
				'požiadať o opravu alebo vymazanie údajov,',
				'obmedziť spracúvanie alebo namietať proti nemu,',
				'odvolať súhlas (nemá vplyv na zákonnosť spracúvania pred odvolaním),',
				'podať sťažnosť Úradu na ochranu osobných údajov SR (dataprotection.gov.sk).'
			]
		}
	],
	contactHeading: 'Kontakt',
	contactLabels: { email: 'E-mail', phone: 'Telefón' },
	backToForm: 'Späť na kontaktný formulár'
};
