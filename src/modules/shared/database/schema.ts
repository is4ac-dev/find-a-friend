import { index, pgEnum, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

export const petAge = pgEnum('pet_age', ['PUPPY', 'ADULT', 'SENIOR']);

export const petSize = pgEnum('pet_size', ['SMALL', 'MEDIUM', 'LARGE']);

export const orgs = pgTable(
  'orgs',
  {
    id: uuid('id').primaryKey(),
    authorName: varchar('author_name').notNull(),
    email: varchar('email').notNull().unique(),
    whatsapp: varchar('whatsapp').notNull(),
    password: varchar('password').notNull(),
    state: varchar('state', { length: 2 }).notNull(),
    city: varchar('city').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [index('idx_orgs_city').on(table.city)],
);

export const pets = pgTable(
  'pets',
  {
    id: uuid('id').primaryKey(),
    name: varchar('name').notNull(),
    about: text('about').notNull(),
    age: petAge('age').notNull(),
    size: petSize('size').notNull(),
    orgId: uuid('org_id')
      .notNull()
      .references(() => orgs.id),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_pets_org_id').on(table.orgId),
    index('idx_pets_filters').on(table.age, table.size),
  ],
);

export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: uuid('id').primaryKey(),
    orgId: uuid('org_id')
      .notNull()
      .references(() => orgs.id),
    tokenHash: varchar('token_hash').notNull().unique(),
    expiresAt: timestamp('expires_at').notNull(),
    revokedAt: timestamp('revoked_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [index('idx_refresh_tokens_org_id').on(table.orgId)],
);
