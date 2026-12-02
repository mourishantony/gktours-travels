CREATE TABLE `drop_fares` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`vehicle` text DEFAULT 'Sedan' NOT NULL,
	`price` integer NOT NULL,
	`note` text DEFAULT 'Toll extra' NOT NULL,
	`active` integer DEFAULT true NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
