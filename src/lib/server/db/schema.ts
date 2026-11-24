import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Single row (id = 1) with everything the owner edits except the gallery and the ordered lists.
// Empty or null text means "not filled in": the content module falls back to defaults.
export const siteSettings = sqliteTable('site_settings', {
	id: integer('id').primaryKey(),
	tagline: text('tagline').notNull().default(''),
	introText: text('intro_text').notNull().default(''),
	aboutHtml: text('about_html').notNull().default(''),
	logoKey: text('logo_key'),
	heroKey: text('hero_key'),
	heroWidth: integer('hero_width'),
	heroHeight: integer('hero_height'),
	phone: text('phone').notNull().default(''),
	email: text('email').notNull().default(''),
	inquiryEmail: text('inquiry_email').notNull().default(''),
	companyId: text('company_id').notNull().default(''),
	address: text('address').notNull().default(''),
	serviceArea: text('service_area').notNull().default(''),
	facebookUrl: text('facebook_url').notNull().default(''),
	instagramUrl: text('instagram_url').notNull().default('')
});

export const fact = sqliteTable('fact', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	value: text('value').notNull(),
	label: text('label').notNull(),
	order: integer('order').notNull()
});

export const service = sqliteTable('service', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	description: text('description').notNull(),
	// Short parameter shown on the right of the service list (e.g. "do 160×320 cm"). Optional.
	spec: text('spec').notNull().default(''),
	order: integer('order').notNull()
});

export const extraService = sqliteTable('extra_service', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	text: text('text').notNull(),
	order: integer('order').notNull()
});
