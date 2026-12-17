CREATE TABLE `collection` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text,
	`date` integer DEFAULT (CURRENT_TIMESTAMP),
	`timestamp` integer DEFAULT (CURRENT_TIMESTAMP),
	`spaceId` integer
);
--> statement-breakpoint
CREATE TABLE `document` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`data` text,
	`date` integer DEFAULT (CURRENT_TIMESTAMP),
	`timestamp` integer DEFAULT (CURRENT_TIMESTAMP),
	`collectionId` integer
);
--> statement-breakpoint
CREATE TABLE `space` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text,
	`date` integer DEFAULT (CURRENT_TIMESTAMP),
	`timestamp` integer DEFAULT (CURRENT_TIMESTAMP)
);
--> statement-breakpoint
-- DROP TABLE `users_table`;