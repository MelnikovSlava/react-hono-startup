import { db } from './index'
import { items } from './schema'

async function main() {
	console.log('Seeding database...')

	const seededItems = await db
		.insert(items)
		.values([
			{
				title: 'Buy groceries',
				description: 'Milk, eggs, bread',
				completed: false,
			},
			{
				title: 'Write documentation',
				description: 'Document the API endpoints',
				completed: false,
			},
			{
				title: 'Setup project',
				description: null,
				completed: true,
			},
		])
		.returning()

	console.log('Created items:', seededItems.map((i) => i.id))
	console.log('Seeding complete!')
}

main().catch((e) => {
	console.error('Seed error:', e)
	process.exit(1)
})