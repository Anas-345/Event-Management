CREATE TYPE "public"."status_enum" AS ENUM('pending', 'done', 'cancelled');--> statement-breakpoint
CREATE TABLE "events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"desc" text NOT NULL,
	"location" text NOT NULL,
	"capacity" integer,
	"status" "status_enum" NOT NULL,
	"oid" uuid NOT NULL,
	"start_time" timestamp with time zone NOT NULL,
	"duration" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."role_enum";--> statement-breakpoint
CREATE TYPE "public"."role_enum" AS ENUM('admin', 'organizer', 'attendee');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE "public"."role_enum" USING "role"::"public"."role_enum";--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_oid_users_id_fk" FOREIGN KEY ("oid") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;