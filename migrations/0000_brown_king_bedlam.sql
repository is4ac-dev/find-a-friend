CREATE TYPE "public"."pet_age" AS ENUM('PUPPY', 'ADULT', 'SENIOR');--> statement-breakpoint
CREATE TYPE "public"."pet_size" AS ENUM('SMALL', 'MEDIUM', 'LARGE');--> statement-breakpoint
CREATE TABLE "orgs" (
	"id" uuid PRIMARY KEY NOT NULL,
	"author_name" varchar NOT NULL,
	"email" varchar NOT NULL,
	"whatsapp" varchar NOT NULL,
	"password" varchar NOT NULL,
	"state" varchar(2) NOT NULL,
	"city" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "orgs_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "pets" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"about" text NOT NULL,
	"age" "pet_age" NOT NULL,
	"size" "pet_size" NOT NULL,
	"org_id" uuid NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pets" ADD CONSTRAINT "pets_org_id_orgs_id_fk" FOREIGN KEY ("org_id") REFERENCES "public"."orgs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_orgs_city" ON "orgs" USING btree ("city");--> statement-breakpoint
CREATE INDEX "idx_pets_org_id" ON "pets" USING btree ("org_id");--> statement-breakpoint
CREATE INDEX "idx_pets_filters" ON "pets" USING btree ("age","size");