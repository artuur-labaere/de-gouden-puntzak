import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_snacks_category" AS ENUM('Chips', 'Snacks', 'Sauces', 'Drinks');
  CREATE TABLE "snacks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"price" numeric NOT NULL,
  	"category" "enum_snacks_category",
  	"vegetarian" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "allergens" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "snacks_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "allergens_id" integer;
  CREATE UNIQUE INDEX "snacks_slug_idx" ON "snacks" USING btree ("slug");
  CREATE INDEX "snacks_updated_at_idx" ON "snacks" USING btree ("updated_at");
  CREATE INDEX "snacks_created_at_idx" ON "snacks" USING btree ("created_at");
  CREATE UNIQUE INDEX "allergens_slug_idx" ON "allergens" USING btree ("slug");
  CREATE INDEX "allergens_updated_at_idx" ON "allergens" USING btree ("updated_at");
  CREATE INDEX "allergens_created_at_idx" ON "allergens" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_snacks_fk" FOREIGN KEY ("snacks_id") REFERENCES "public"."snacks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_allergens_fk" FOREIGN KEY ("allergens_id") REFERENCES "public"."allergens"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_snacks_id_idx" ON "payload_locked_documents_rels" USING btree ("snacks_id");
  CREATE INDEX "payload_locked_documents_rels_allergens_id_idx" ON "payload_locked_documents_rels" USING btree ("allergens_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "snacks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "allergens" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "snacks" CASCADE;
  DROP TABLE "allergens" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_snacks_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_allergens_fk";
  
  DROP INDEX "payload_locked_documents_rels_snacks_id_idx";
  DROP INDEX "payload_locked_documents_rels_allergens_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "snacks_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "allergens_id";
  DROP TYPE "public"."enum_snacks_category";`)
}
