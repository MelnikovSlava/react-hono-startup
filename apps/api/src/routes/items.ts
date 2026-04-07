import { zValidator } from '@hono/zod-validator'
import db, { items } from '@myapp/database'
import { eq } from 'drizzle-orm'
import { Hono } from 'hono'
import { z } from 'zod'

const createItemSchema = z.object({
	title: z.string().min(1, 'Title is required'),
	description: z.string().nullable().optional(),
	completed: z.boolean().optional().default(false),
})

const updateItemSchema = z.object({
	title: z.string().min(1).optional(),
	description: z.string().nullable().optional(),
	completed: z.boolean().optional(),
})

export const itemsRouter = new Hono()

// GET /api/items — list all items
itemsRouter.get('/', async (c) => {
	const allItems = await db.select().from(items)
	return c.json({ data: allItems, ok: true })
})

// GET /api/items/:id — get single item
itemsRouter.get('/:id', async (c) => {
	const id = Number(c.req.param('id'))
	if (Number.isNaN(id)) {
		return c.json({ error: 'Invalid id', ok: false }, 400)
	}
	const [item] = await db.select().from(items).where(eq(items.id, id))
	if (!item) {
		return c.json({ error: 'Item not found', ok: false }, 404)
	}
	return c.json({ data: item, ok: true })
})

// POST /api/items — create item
itemsRouter.post('/', zValidator('json', createItemSchema), async (c) => {
	const body = c.req.valid('json')
	const [created] = await db.insert(items).values(body).returning()
	return c.json({ data: created, ok: true }, 201)
})

// PUT /api/items/:id — update item
itemsRouter.put('/:id', zValidator('json', updateItemSchema), async (c) => {
	const id = Number(c.req.param('id'))
	if (Number.isNaN(id)) {
		return c.json({ error: 'Invalid id', ok: false }, 400)
	}
	const body = c.req.valid('json')
	const [updated] = await db
		.update(items)
		.set({ ...body, updatedAt: new Date().toISOString() })
		.where(eq(items.id, id))
		.returning()
	if (!updated) {
		return c.json({ error: 'Item not found', ok: false }, 404)
	}
	return c.json({ data: updated, ok: true })
})

// DELETE /api/items/:id — delete item
itemsRouter.delete('/:id', async (c) => {
	const id = Number(c.req.param('id'))
	if (Number.isNaN(id)) {
		return c.json({ error: 'Invalid id', ok: false }, 400)
	}
	const [deleted] = await db.delete(items).where(eq(items.id, id)).returning()
	if (!deleted) {
		return c.json({ error: 'Item not found', ok: false }, 404)
	}
	return c.json({ data: deleted, ok: true })
})