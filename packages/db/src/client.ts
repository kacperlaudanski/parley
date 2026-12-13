import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import * as schema from './schemas';
import type { Db } from './types';

export const createDb = (url: string): Db => {
  const client = postgres(url, { prepare: false });

  return drizzle(client, { schema, casing: 'snake_case' });
};
