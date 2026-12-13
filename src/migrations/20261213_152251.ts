import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "snacks_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"allergens_id" integer
  );
  
  ALTER TABLE "snacks_rels" ADD CONSTRAINT "snacks_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."snacks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "snacks_rels" ADD CONSTRAINT "snacks_rels_allergens_fk" FOREIGN KEY ("allergens_id") REFERENCES "public"."allergens"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "snacks_rels_order_idx" ON "snacks_rels" USING btree ("order");
  CREATE INDEX "snacks_rels_parent_idx" ON "snacks_rels" USING btree ("parent_id");
  CREATE INDEX "snacks_rels_path_idx" ON "snacks_rels" USING btree ("path");
  CREATE INDEX "snacks_rels_allergens_id_idx" ON "snacks_rels" USING btree ("allergens_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "snacks_rels" CASCADE;`)
}
