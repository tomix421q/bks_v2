/**
 * Slovak typesetting: a one-letter preposition or conjunction (a, i, k, o, s, u, v, z) must not
 * end a line. It gets a non-breaking space to the next word, so the two always wrap together.
 * Only a word that stands alone counts (after the start, a space, a bracket or an opening quote).
 */
const ONE_LETTER = /(?<=^|[\s(„"])([aikosuvz]) +(?=\S)/giu;

export function bindPrepositions(text: string): string {
	return text.replace(ONE_LETTER, '$1 ');
}
