import { describe, expect, it } from 'vitest';
import type { CompanyInfo } from '$lib/content/site';
import { jsonLdScript, localBusinessJsonLd, pageMeta, sitemapXml } from '$lib/utils/seo';

const ORIGIN = 'https://bks-obkladacskeprace.sk';

const FULL_COMPANY: CompanyInfo = {
	phone: { display: '0905 123 456', href: 'tel:0905123456' },
	email: 'info@bks.sk',
	serviceArea: 'Bratislava a okolie',
	address: 'Hlavná 1, 811 01 Bratislava',
	facebookUrl: 'https://facebook.com/bks',
	instagramUrl: 'https://instagram.com/bks'
};

const EMPTY_COMPANY: CompanyInfo = {
	phone: null,
	email: null,
	serviceArea: 'Bratislava a okolie',
	address: null,
	facebookUrl: null,
	instagramUrl: null
};

describe('localBusinessJsonLd', () => {
	it('builds LocalBusiness from the company details with absolute logo, image and url', () => {
		const data = localBusinessJsonLd({
			origin: ORIGIN,
			company: FULL_COMPANY,
			logo: '/uploads/logo/abc-512.webp',
			image: '/uploads/hero/def-1920.webp'
		});

		expect(data).toEqual({
			'@context': 'https://schema.org',
			'@type': 'LocalBusiness',
			name: 'BKS Obkladačské práce',
			url: `${ORIGIN}/`,
			logo: `${ORIGIN}/uploads/logo/abc-512.webp`,
			image: `${ORIGIN}/uploads/hero/def-1920.webp`,
			telephone: '0905123456',
			email: 'info@bks.sk',
			areaServed: 'Bratislava a okolie',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Hlavná 1, 811 01 Bratislava',
				addressCountry: 'SK'
			},
			sameAs: ['https://facebook.com/bks', 'https://instagram.com/bks']
		});
	});

	it('leaves out the phone, e-mail and social links the owner did not fill in', () => {
		const data = localBusinessJsonLd({
			origin: ORIGIN,
			company: EMPTY_COMPANY,
			logo: '/logo/graphicTransparent.png',
			image: '/koncept/17.jpg'
		});

		expect(data).not.toHaveProperty('telephone');
		expect(data).not.toHaveProperty('email');
		expect(data).not.toHaveProperty('sameAs');
		expect(data.areaServed).toBe('Bratislava a okolie');
	});

	it('falls back to the city when the owner did not fill in the address', () => {
		const data = localBusinessJsonLd({
			origin: ORIGIN,
			company: EMPTY_COMPANY,
			logo: '/logo.png',
			image: '/a.jpg'
		});

		expect(data.address).toEqual({
			'@type': 'PostalAddress',
			addressLocality: 'Bratislava',
			addressCountry: 'SK'
		});
	});

	it('keeps only the social links that are set', () => {
		const data = localBusinessJsonLd({
			origin: ORIGIN,
			company: { ...EMPTY_COMPANY, instagramUrl: 'https://instagram.com/bks' },
			logo: '/logo.png',
			image: '/a.jpg'
		});

		expect(data.sameAs).toEqual(['https://instagram.com/bks']);
	});
});

describe('jsonLdScript', () => {
	it('escapes "<" so owner text cannot close the script tag', () => {
		const html = jsonLdScript({ name: '</script><script>alert(1)</script>' });

		expect(html.match(/<\/script>/g)).toHaveLength(1);
		expect(html).toContain('\\u003c/script>');
	});
});

describe('sitemapXml', () => {
	it('lists the five public pages and the privacy notice as absolute URLs', () => {
		const locs = [...sitemapXml(ORIGIN).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

		expect(locs).toEqual([
			`${ORIGIN}/`,
			`${ORIGIN}/o-nas`,
			`${ORIGIN}/sluzby`,
			`${ORIGIN}/galeria`,
			`${ORIGIN}/kontakt`,
			`${ORIGIN}/ochrana-osobnych-udajov`
		]);
	});

	it('never lists the administration', () => {
		expect(sitemapXml(ORIGIN)).not.toContain('/admin');
	});
});

describe('pageMeta', () => {
	const image = (src: string) => ({ src, width: 1600, height: 1200, alt: 'Kúpeľňa' });

	it('adds the site name to the title and makes canonical and share image absolute', () => {
		const meta = pageMeta(
			{ origin: ORIGIN, image: image('/uploads/gallery/x-1600.webp') },
			{ path: '/galeria', title: 'Galéria', description: 'Fotky' }
		);

		expect(meta).toEqual({
			title: 'Galéria · BKS Obkladačské práce',
			description: 'Fotky',
			canonical: `${ORIGIN}/galeria`,
			image: image(`${ORIGIN}/uploads/gallery/x-1600.webp`)
		});
	});

	it('keeps an image that is already an absolute URL (R2 storage)', () => {
		const meta = pageMeta(
			{ origin: ORIGIN, image: image('https://img.bks.sk/hero.webp') },
			{ path: '/', title: 'Domov', description: '' }
		);

		expect(meta.image.src).toBe('https://img.bks.sk/hero.webp');
	});
});
