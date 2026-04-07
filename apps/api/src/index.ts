import db, { migrate } from '@myapp/database'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { env } from './env'
import { itemsRouter } from './routes/items'

const app = new Hono()

// Middleware
app.use('*', logger())
app.use(
	'*',
	cors({
		origin: '*',
		allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
		allowHeaders: ['Content-Type', 'Authorization'],
	}),
)

// Health check
app.get('/health', (c) => {
	return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Routes
app.route('/api/items', itemsRouter)

// Error handler
app.onError((err, c) => {
	console.error('Unhandled error:', err)
	const isProd = env.NODE_ENV === 'production'
	return c.json(
		{ error: 'Internal server error', ...(isProd ? {} : { message: err.message }) },
		500,
	)
})

// Not found handler
app.notFound((c) => {
	return c.json({ error: 'Not found' }, 404)
})

// Run migrations before starting the server (skip in test environment)
if (env.NODE_ENV !== 'test') {
	const migrationsFolder = process.env.MIGRATIONS_FOLDER ?? './drizzle'
	migrate(db, { migrationsFolder })
	console.log('Migrations applied.')
}

const port = env.PORT

console.log(`MyApp API starting on port ${port}`)

export default {
	port,
	fetch: app.fetch,
}