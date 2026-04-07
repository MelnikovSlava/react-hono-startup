import { drizzle } from 'drizzle-orm/bun-sqlite'
import { migrate } from 'drizzle-orm/bun-sqlite/migrator'

const dbUrl = (process.env.DATABASE_URL ?? './dev.db').replace('file:', '')

export const db = drizzle({
	connection: { source: dbUrl },
	logger: process.env.NODE_ENV === 'development',
})

export * from './schema'
export { migrate }

export type { Item, NewItem } from './types'

export default db