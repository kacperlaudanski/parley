ALTER TABLE "chunks" RENAME COLUMN "userId" TO "user_id";--> statement-breakpoint
ALTER TABLE "chunks" RENAME COLUMN "noteId" TO "note_id";--> statement-breakpoint
ALTER TABLE "chunks" RENAME COLUMN "createdAt" TO "created_at";--> statement-breakpoint
ALTER TABLE "notes" RENAME COLUMN "userId" TO "user_id";--> statement-breakpoint
ALTER TABLE "notes" RENAME COLUMN "createdAt" TO "created_at";--> statement-breakpoint
ALTER TABLE "chunks" DROP CONSTRAINT "chunks_noteId_notes_id_fk";
--> statement-breakpoint
DROP INDEX "chunks_user_id_idx";--> statement-breakpoint
DROP INDEX "chunks_note_id_idx";--> statement-breakpoint
DROP INDEX "notes_user_id_path_idx";--> statement-breakpoint
ALTER TABLE "chunks" ADD CONSTRAINT "chunks_note_id_notes_id_fk" FOREIGN KEY ("note_id") REFERENCES "public"."notes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "chunks_user_id_idx" ON "chunks" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "chunks_note_id_idx" ON "chunks" USING btree ("note_id");--> statement-breakpoint
CREATE UNIQUE INDEX "notes_user_id_path_idx" ON "notes" USING btree ("user_id","path");