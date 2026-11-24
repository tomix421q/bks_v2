CREATE TABLE `extra_service` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`text` text NOT NULL,
	`order` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `fact` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`value` text NOT NULL,
	`label` text NOT NULL,
	`order` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `service` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL,
	`spec` text DEFAULT '' NOT NULL,
	`order` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `site_settings` (
	`id` integer PRIMARY KEY NOT NULL,
	`tagline` text DEFAULT '' NOT NULL,
	`intro_text` text DEFAULT '' NOT NULL,
	`about_html` text DEFAULT '' NOT NULL,
	`logo_key` text,
	`hero_key` text,
	`hero_width` integer,
	`hero_height` integer,
	`phone` text DEFAULT '' NOT NULL,
	`email` text DEFAULT '' NOT NULL,
	`inquiry_email` text DEFAULT '' NOT NULL,
	`company_id` text DEFAULT '' NOT NULL,
	`address` text DEFAULT '' NOT NULL,
	`service_area` text DEFAULT '' NOT NULL,
	`facebook_url` text DEFAULT '' NOT NULL,
	`instagram_url` text DEFAULT '' NOT NULL
);
