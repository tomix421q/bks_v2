import { describe, expect, it } from 'vitest';
import { sanitizeAboutHtml } from '$lib/server/content/sanitize';

describe('sanitizeAboutHtml', () => {
	it('drops script tags together with their content', () => {
		expect(sanitizeAboutHtml('<p>Ahoj</p><script>alert(1)</script>')).toBe('<p>Ahoj</p>');
	});

	it('keeps paragraphs, bold, italic, line breaks and both kinds of lists', () => {
		const html =
			'<p><strong>Tučné</strong> a <em>kurzíva</em><br />nový riadok</p>' +
			'<ul><li><p>Obklady</p></li></ul><ol><li><p>Dlažby</p></li></ol>';

		expect(sanitizeAboutHtml(html)).toBe(
			'<p><strong>Tučné</strong> a <em>kurzíva</em><br />nový riadok</p>' +
				'<ul><li><p>Obklady</p></li></ul><ol><li><p>Dlažby</p></li></ol>'
		);
	});

	it('keeps https, mailto and tel links and marks them noopener nofollow', () => {
		const html =
			'<p><a href="https://example.sk">web</a> <a href="mailto:info@example.sk">mail</a> ' +
			'<a href="tel:+421900123456">telefón</a></p>';

		expect(sanitizeAboutHtml(html)).toBe(
			'<p><a href="https://example.sk" rel="noopener nofollow">web</a> ' +
				'<a href="mailto:info@example.sk" rel="noopener nofollow">mail</a> ' +
				'<a href="tel:+421900123456" rel="noopener nofollow">telefón</a></p>'
		);
	});

	it('drops the link but keeps its text when the scheme is not allowed', () => {
		const html =
			'<p><a href="javascript:alert(1)">klik</a> <a href="JaVaScRiPt:alert(1)">klik</a> ' +
			'<a href="http://example.sk">http</a> <a href="data:text/html,x">data</a> <a>prázdny</a></p>';

		expect(sanitizeAboutHtml(html)).toBe('<p>klik klik http data prázdny</p>');
	});

	it('drops style tags and style attributes', () => {
		const html = '<style>p { color: red }</style><p style="color: red">Text</p>';

		expect(sanitizeAboutHtml(html)).toBe('<p>Text</p>');
	});

	it('drops on* event attributes and any other attributes', () => {
		const html =
			'<p onclick="alert(1)" class="x" id="y">Text</p>' +
			'<a href="https://example.sk" onmouseover="alert(1)" target="_blank" rel="opener">web</a>';

		expect(sanitizeAboutHtml(html)).toBe(
			'<p>Text</p><a href="https://example.sk" rel="noopener nofollow">web</a>'
		);
	});

	it('drops disallowed tags but keeps their text', () => {
		const html =
			'<h1>Nadpis</h1><p><span>Farba</span> <u>podčiarknuté</u></p>' +
			'<img src="x" onerror="alert(1)" /><iframe src="https://example.sk"></iframe>' +
			'<table><tr><td>bunka</td></tr></table>';

		expect(sanitizeAboutHtml(html)).toBe('Nadpis<p>Farba podčiarknuté</p>bunka');
	});
});
