import { integer } from 'drizzle-orm/pg-core';
import { serial, text } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { users } from './users.schema';
import { posts } from './posts.schema';

export const comments = pgTable('comments', {
  id: serial('id').primaryKey(),
  text: text('title').notNull(),
  authorId: integer('authorId').references(() => users.id),
  postId: integer('postId').references(() => posts.id, {
    onDelete: 'cascade',
  }),
});
