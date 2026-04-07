import { sql } from 'drizzle-orm'
import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const items = sqliteTable('items', {
	id: int().primaryKey({ autoIncrement: true }),
	title: text().notNull(),
	description: text(),
	completed: int({ mode: 'boolean' }).notNull().default(false),
	createdAt: text().notNull().default(sql`(CURRENT_TIMESTAMP)`),
	updatedAt: text().notNull().default(sql`(CURRENT_TIMESTAMP)`),
})