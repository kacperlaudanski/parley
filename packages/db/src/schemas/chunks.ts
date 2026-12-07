import { index, integer, pgTable, text, timestamp, uuid, vector } from 'drizzle-orm/pg-core';

import { embeddingDimensions } from '../consts';
import { notes } from './notes';

export const chunks = pgTable(
  'chunks',
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid().notNull(),
    noteId: uuid().notNull().references(() => notes.id, { onDelete: 'cascade' }),
    position: integer().notNull(),
    heading: text(),
    content: text().notNull(),
    embedding: vector({ dimensions: embeddingDimensions }).notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('chunks_embedding_idx').using('hnsw', table.embedding.op('vector_cosine_ops')),
    index('chunks_user_id_idx').on(table.userId),
    index('chunks_note_id_idx').on(table.noteId),
  ],
);
