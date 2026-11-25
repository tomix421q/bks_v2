import sanitizeHtml from 'sanitize-html';

const ALLOWED_HREF = /^(https:|mailto:|tel:)/i;

/**
 * Cleans the "O nás" text from the editor before it is saved. Only the formatting the editor
 * offers survives, so nothing dangerous or design-breaking reaches the public page.
 */
export function sanitizeAboutHtml(html: string): string {
	return sanitizeHtml(html, {
		allowedTags: ['p', 'br', 'strong', 'em', 'ul', 'ol', 'li', 'a'],
		allowedAttributes: { a: ['href', 'rel'] },
		allowedSchemes: ['https', 'mailto', 'tel'],
		transformTags: {
			// A link without an allowed address becomes plain text (a disallowed tag keeps only its text).
			// rel is always set here, never taken from the input, and links open in the same tab
			a: (tagName, attribs): sanitizeHtml.Tag => {
				const href = attribs.href?.trim() ?? '';
				return ALLOWED_HREF.test(href)
					? { tagName, attribs: { href, rel: 'noopener nofollow' } }
					: { tagName: 'span', attribs: {} };
			}
		}
	});
}
