CREATE TABLE `collection` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`order` integer DEFAULT 1,
	`isOpen` integer DEFAULT true,
	`createdAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`updatedAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`spaceId` integer
);
--> statement-breakpoint
CREATE TABLE `document` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`order` integer DEFAULT 1,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`createdAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`updatedAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`collectionId` integer
);
--> statement-breakpoint
CREATE TABLE `documentContent` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`data` text,
	`createdAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`updatedAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`documentId` integer
);
--> statement-breakpoint
CREATE TABLE `openTabs` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`order` integer DEFAULT 1,
	`collectionId` integer,
	`documentId` integer
);
--> statement-breakpoint
CREATE TABLE `space` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`savedState` text DEFAULT '{}',
	`createdAt` integer DEFAULT (CURRENT_TIMESTAMP),
	`updatedAt` integer DEFAULT (CURRENT_TIMESTAMP)
);
