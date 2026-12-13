import { createDb, type Db } from '@parley/db';

let db: Db | undefined;

export const getDb = (): Db => {
  if (!db) {
    const url = process.env.DATABASE_URL;

    if (!url) {
      throw new Error('No DATABASE_URL provided (transaction pooler, port 6543)');
    }

    db = createDb(url);
  }

  return db;
};
