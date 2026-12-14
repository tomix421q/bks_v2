// Texts of the inquiry (Dopyt): field errors, e-mail to the owner and the messages on the Kontakt
// page. The form labels themselves are in `CONTACT_FORM` (site.ts).

export const INQUIRY_LIMITS = {
	name: 100,
	phone: 30,
	email: 254,
	place: 100,
	message: 3000
} as const;

/** What the Kontakt page action answers with (`form` on the page); mirrors the server result. */
export type InquiryFormState =
	| { status: 'ok' }
	| {
			status: 'invalid';
			errors: Partial<Record<InquiryField, string>>;
			values: {
				name: string;
				phone: string;
				email: string;
				place: string;
				message: string;
				consent: boolean;
			};
	  }
	| { status: 'rate_limited' }
	| { status: 'send_failed' };

export type InquiryField = 'name' | 'phone' | 'email' | 'place' | 'message' | 'consent';

export const INQUIRY_ERRORS = {
	nameRequired: 'Napíšte, ako sa voláte.',
	nameTooLong: `Meno môže mať najviac ${INQUIRY_LIMITS.name} znakov.`,
	phoneRequired: 'Napíšte telefónne číslo, na ktorom vás zastihneme.',
	phoneInvalid: 'Zadajte slovenské číslo, napríklad 0903 123 456 alebo +421 903 123 456.',
	emailInvalid: 'E-mail nemá správny tvar, napríklad meno@domena.sk.',
	emailTooLong: `E-mail môže mať najviac ${INQUIRY_LIMITS.email} znakov.`,
	placeTooLong: `Lokalita môže mať najviac ${INQUIRY_LIMITS.place} znakov.`,
	messageRequired: 'Napíšte pár viet o tom, čo potrebujete.',
	messageTooLong: `Správa môže mať najviac ${INQUIRY_LIMITS.message} znakov.`,
	consentRequired: 'Bez súhlasu so spracovaním údajov nemôžeme dopyt prijať.'
} as const;

export const INQUIRY_EMAIL = {
	subject: (name: string) => `Nový dopyt z webu: ${name}`,
	heading: 'Nový dopyt z webu',
	labels: {
		name: 'Meno',
		phone: 'Telefón',
		email: 'E-mail',
		place: 'Lokalita',
		message: 'Správa'
	},
	notProvided: 'neuvedené',
	replyHint: 'Odpovedať môžete priamo na tento e-mail, odpoveď pôjde návštevníkovi.',
	replyHintNoEmail: 'Návštevník nezadal e-mail, zavolajte mu na uvedené číslo.'
} as const;

/** Honeypot field name: looks attractive to bots, hidden from people. */
export const INQUIRY_HONEYPOT_FIELD = 'website';

export const INQUIRY_UI = {
	submitting: 'Odosielam…',
	/** Under the submit button: what happens next. */
	submitHint: 'Ozveme sa zvyčajne do dvoch pracovných dní.',
	honeypotLabel: 'Toto pole nechajte prázdne',
	consentBefore:
		'Súhlasím so spracovaním osobných údajov na účel odpovede na dopyt. Podrobnosti v ',
	consentLink: 'ochrane osobných údajov',
	consentAfter: '.',
	errorSummary: 'Formulár obsahuje chyby. Opravte označené polia.',
	success: {
		title: 'Ďakujeme, dopyt sme prijali',
		text: 'Ozveme sa vám čo najskôr, zvyčajne do dvoch pracovných dní.'
	},
	rateLimited: 'Z vašej adresy prišlo príliš veľa dopytov. Skúste to neskôr alebo nám zavolajte.',
	sendFailed: 'Dopyt sa nepodarilo odoslať. Skúste to znova neskôr alebo nám zavolajte.',
	callPrefix: 'Zavolajte nám na'
} as const;
