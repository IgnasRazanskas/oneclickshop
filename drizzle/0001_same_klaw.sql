ALTER TABLE "order" ADD COLUMN "download_token_hash" text;--> statement-breakpoint
ALTER TABLE "order" ADD COLUMN "download_expires_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "order" ADD COLUMN "download_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "order" ADD CONSTRAINT "order_download_token_hash_unique" UNIQUE("download_token_hash");