/**
 * Slovak typesetting: a one-letter preposition or conjunction (a, i, k, o, s, u, v, z) must not
 * end a line. It gets a non-breaking space to the next word, so the two always wrap together.
 * Only a word that stands alone counts (after the start, a space, a bracket or an opening quote).
 */
const ONE_LETTER = /(?<=^|[\s(„"])([aikosuvz]) +(?=\S)/giu;
/** A unit after a number ("160×320 cm", "30–40 %", "20 €") stays on the number's line too. */
const NUMBER_UNIT = /(\d) +(?=(?:mm|cm|m²|m|%|€|kg)(?![\p{L}\d]))/gu;

export function bindPrepositions(text: string): string {
	return text.replace(ONE_LETTER, '$1 ').replace(NUMBER_UNIT, '$1 ');
}

/** The same for an HTML fragment: only the text between tags changes, never a tag or attribute. */
export function bindPrepositionsHtml(html: string): string {
	return html
		.split(/(<[^>]*>)/)
		.map((part) => (part.startsWith('<') ? part : bindPrepositions(part)))
		.join('');
}
