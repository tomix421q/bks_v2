import { describe, expect, it } from 'vitest';
import { bindPrepositions, bindPrepositionsHtml } from '$lib/utils/prepositions';

const NBSP = ' ';

describe('bindPrepositions', () => {
	it('binds a one-letter preposition to the next word', () => {
		expect(bindPrepositions('Poradíme s výberom obkladu')).toBe(`Poradíme s${NBSP}výberom obkladu`);
	});

	it('binds one-letter conjunctions too', () => {
		expect(bindPrepositions('obklady a dlažby i sanita')).toBe(
			`obklady a${NBSP}dlažby i${NBSP}sanita`
		);
	});

	it('handles two one-letter words in a row', () => {
		expect(bindPrepositions('kúpeľňa a v dome')).toBe(`kúpeľňa a${NBSP}v${NBSP}dome`);
	});

	it('handles a capital letter at the start and after a bracket or quote', () => {
		expect(bindPrepositions('V kúpeľni (s obkladom) „k stene“')).toBe(
			`V${NBSP}kúpeľni (s${NBSP}obkladom) „k${NBSP}stene“`
		);
	});

	it('leaves longer words and one-letter word endings alone', () => {
		expect(bindPrepositions('do domu, na kľúč')).toBe('do domu, na kľúč');
		expect(bindPrepositions('kúpeľňa a ')).toBe('kúpeľňa a ');
	});

	it('leaves an empty text empty', () => {
		expect(bindPrepositions('')).toBe('');
	});

	it('keeps a unit on the line of its number', () => {
		expect(bindPrepositions('do 160×320 cm, zľava 30–40 % a 5 m² za 20 €')).toBe(
			`do 160×320${NBSP}cm, zľava 30–40${NBSP}% a${NBSP}5${NBSP}m² za 20${NBSP}€`
		);
	});

	it('does not glue a number to an ordinary word', () => {
		expect(bindPrepositions('25 rokov a 3 mesiace')).toBe(`25 rokov a${NBSP}3 mesiace`);
	});
});

describe('bindPrepositionsHtml', () => {
	it('binds prepositions in the text of an HTML fragment', () => {
		expect(bindPrepositionsHtml('<p>Poradíme s výberom.</p><p>V kúpeľni a v dome.</p>')).toBe(
			`<p>Poradíme s${NBSP}výberom.</p><p>V${NBSP}kúpeľni a${NBSP}v${NBSP}dome.</p>`
		);
	});

	it('binds a preposition right after a tag', () => {
		expect(bindPrepositionsHtml('<p><strong>s výberom</strong></p>')).toBe(
			`<p><strong>s${NBSP}výberom</strong></p>`
		);
	});

	it('never changes a tag or its attributes', () => {
		const html = '<a href="https://example.sk/a b" rel="noopener nofollow">odkaz</a>';
		expect(bindPrepositionsHtml(html)).toBe(html);
	});

	it('works again on a text it already bound', () => {
		const once = bindPrepositionsHtml('<p>kúpeľňa a v dome</p>');
		expect(bindPrepositionsHtml(once)).toBe(once);
	});
});
