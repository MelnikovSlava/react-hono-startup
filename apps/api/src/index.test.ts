import { describe, expect, it } from 'bun:test'
import server from './index'

describe('health check', () => {
	it('GET /health returns status ok', async () => {
		const res = await server.fetch(new Request('http://localhost/health'))
		expect(res.status).toBe(200)
		const body = await res.json()
		expect(body).toMatchObject({ status: 'ok' })
		expect(typeof body.timestamp).toBe('string')
	})

	it('GET /unknown returns 404', async () => {
		const res = await server.fetch(new Request('http://localhost/unknown'))
		expect(res.status).toBe(404)
		const body = await res.json()
		expect(body).toMatchObject({ error: 'Not found' })
	})
})
