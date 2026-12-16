import { describe, expect, it } from 'vitest';
import { bindPrepositions } from '$lib/utils/prepositions';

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
		expect(bindPrepositions('do 160×320 cm, na kľúč')).toBe('do 160×320 cm, na kľúč');
		expect(bindPrepositions('kúpeľňa a ')).toBe('kúpeľňa a ');
	});

	it('leaves an empty text empty', () => {
		expect(bindPrepositions('')).toBe('');
	});
});
