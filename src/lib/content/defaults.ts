// Default website texts (SK) the owner can edit in the admin. They fill an empty field on the
// public pages and are the seed for the first start, so the website is never empty.

import { bindPrepositionsHtml } from '$lib/utils/prepositions';

export const DEFAULT_TEXTS = {
	tagline: 'Obkladáme a dláždime už 25 rokov.',
	introText:
		'Kúpeľne, WC, byty a domy na západnom a strednom Slovensku. Obklady a dlažby aj vo veľkoformáte do 160×320 cm.',
	// Bound like a text the owner saves (`saveAbout`), so no one-letter preposition ends a line.
	aboutHtml: bindPrepositionsHtml(
		'<p>Sme partia obkladačov s vyše 25-ročnou praxou. Patríme medzi prvých na Slovensku, ktorí začali klásť veľkoformátové dlažby do 160×320 cm.</p>' +
			'<p>Robíme s citom pre detail: rovné škáry, presné rezy a čisté hrany pri každom kuse dlažby. S majiteľom sme v kontakte od obhliadky po odovzdanie. Poradíme s výberom materiálu a vybavíme ho so zľavou 30–40 % u našich dodávateľov.</p>'
	),
	serviceArea:
		'Bratislavský kraj, Trnavský kraj, Trenčiansky kraj, Banskobystrický kraj, Žilinský kraj'
};
