import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Single row (id = 1) with everything the owner edits except the gallery and the ordered lists.
// Empty or null text means "not filled in": the content module falls back to defaults.
export const siteSettings = sqliteTable('site_settings', {
	id: integer('id').primaryKey(),
	tagline: text('tagline').notNull().default(''),
	introText: text('intro_text').notNull().default(''),
	aboutHtml: text('about_html').notNull().default(''),
	logoKey: text('logo_key'),
	// Size of the stored logo file, so the header can reserve its space. Null for older logos.
	logoWidth: integer('logo_width'),
	logoHeight: integer('logo_height'),
	heroKey: text('hero_key'),
	heroWidth: integer('hero_width'),
	heroHeight: integer('hero_height'),
	// The two photos beside the "O nás" text. Null while the gallery photos stand in for them.
	aboutPhoto1Key: text('about_photo_1_key'),
	aboutPhoto1Width: integer('about_photo_1_width'),
	aboutPhoto1Height: integer('about_photo_1_height'),
	aboutPhoto2Key: text('about_photo_2_key'),
	aboutPhoto2Width: integer('about_photo_2_width'),
	aboutPhoto2Height: integer('about_photo_2_height'),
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

// One gallery photo. `storageKey` is the base key of the stored variants (see images/store.ts),
// `width`/`height` the size of the original after the EXIF rotation. The index serves the
// gallery order (pinned first, then newest).
export const photo = sqliteTable(
	'photo',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		storageKey: text('storage_key').notNull(),
		width: integer('width').notNull(),
		height: integer('height').notNull(),
		caption: text('caption'),
		pinned: integer('pinned', { mode: 'boolean' }).notNull().default(false),
		createdAt: integer('created_at', { mode: 'timestamp_ms' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(t) => [index('photo_pinned_created_at_idx').on(t.pinned, t.createdAt)]
);

export const extraService = sqliteTable('extra_service', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	text: text('text').notNull(),
	order: integer('order').notNull()
});
