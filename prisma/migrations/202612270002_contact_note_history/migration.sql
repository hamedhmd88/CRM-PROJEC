-- Preserve the prior body when a note is edited.
ALTER TABLE "ContactNote" ADD COLUMN "version" INTEGER NOT NULL DEFAULT 1;
CREATE TABLE "ContactNoteRevision" (
  "id" TEXT NOT NULL,
  "noteId" TEXT NOT NULL,
  "version" INTEGER NOT NULL,
  "body" TEXT NOT NULL,
  "editorId" TEXT NOT NULL,
  "editedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ContactNoteRevision_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ContactNoteRevision_noteId_version_key" ON "ContactNoteRevision"("noteId", "version");
ALTER TABLE "ContactNoteRevision" ADD CONSTRAINT "ContactNoteRevision_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "ContactNote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
