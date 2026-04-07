import type { items } from './schema'

export type Item = typeof items.$inferSelect
export type NewItem = typeof items.$inferInsert