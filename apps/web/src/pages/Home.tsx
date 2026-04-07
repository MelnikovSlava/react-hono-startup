import { useEffect, useState } from 'react'

interface Item {
	id: number
	title: string
	description: string | null
	completed: boolean
	createdAt: string
	updatedAt: string
}

const API_BASE = '/api'

export function Home() {
	const [items, setItems] = useState<Item[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [newTitle, setNewTitle] = useState('')
	const [newDescription, setNewDescription] = useState('')
	const [submitting, setSubmitting] = useState(false)

	const fetchItems = async () => {
		try {
			setLoading(true)
			const res = await fetch(`${API_BASE}/items`)
			const json = await res.json()
			if (json.ok) {
				setItems(json.data)
			} else {
				setError(json.error)
			}
		} catch (e) {
			setError('Failed to fetch items')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchItems()
	}, [])

	const handleCreate = async (e: React.FormEvent) => {
		e.preventDefault()
		if (!newTitle.trim()) return
		try {
			setSubmitting(true)
			const res = await fetch(`${API_BASE}/items`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					title: newTitle.trim(),
					description: newDescription.trim() || null,
				}),
			})
			const json = await res.json()
			if (json.ok) {
				setItems((prev) => [...prev, json.data])
				setNewTitle('')
				setNewDescription('')
			} else {
				setError(json.error)
			}
		} catch (e) {
			setError('Failed to create item')
		} finally {
			setSubmitting(false)
		}
	}

	const handleToggle = async (item: Item) => {
		try {
			const res = await fetch(`${API_BASE}/items/${item.id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ completed: !item.completed }),
			})
			const json = await res.json()
			if (json.ok) {
				setItems((prev) => prev.map((i) => (i.id === item.id ? json.data : i)))
			}
		} catch (e) {
			setError('Failed to update item')
		}
	}

	const handleDelete = async (id: number) => {
		try {
			const res = await fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' })
			const json = await res.json()
			if (json.ok) {
				setItems((prev) => prev.filter((i) => i.id !== id))
			}
		} catch (e) {
			setError('Failed to delete item')
		}
	}

	return (
		<div className="max-w-2xl mx-auto p-6">
			<h1 className="text-3xl font-bold mb-8">MyApp — Items</h1>

			{/* Create form */}
			<form onSubmit={handleCreate} className="mb-8 p-4 bg-white rounded-lg shadow">
				<h2 className="text-lg font-semibold mb-4">Add new item</h2>
				<div className="flex flex-col gap-3">
					<input
						type="text"
						value={newTitle}
						onChange={(e) => setNewTitle(e.target.value)}
						placeholder="Title *"
						className="border rounded px-3 py-2 text-sm"
						required
					/>
					<input
						type="text"
						value={newDescription}
						onChange={(e) => setNewDescription(e.target.value)}
						placeholder="Description (optional)"
						className="border rounded px-3 py-2 text-sm"
					/>
					<button
						type="submit"
						disabled={submitting}
						className="bg-blue-600 text-white rounded px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
					>
						{submitting ? 'Adding...' : 'Add item'}
					</button>
				</div>
			</form>

			{/* Error */}
			{error && (
				<div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
					{error}
					<button onClick={() => setError(null)} className="ml-2 underline">
						Dismiss
					</button>
				</div>
			)}

			{/* Items list */}
			{loading ? (
				<p className="text-gray-500">Loading...</p>
			) : items.length === 0 ? (
				<p className="text-gray-500">No items yet. Add one above!</p>
			) : (
				<ul className="flex flex-col gap-3">
					{items.map((item) => (
						<li
							key={item.id}
							className="flex items-start gap-3 p-4 bg-white rounded-lg shadow"
						>
							<input
								type="checkbox"
								checked={item.completed}
								onChange={() => handleToggle(item)}
								className="mt-1 h-4 w-4 cursor-pointer"
							/>
							<div className="flex-1">
								<p
									className={`font-medium ${
										item.completed ? 'line-through text-gray-400' : ''
									}`}
								>
									{item.title}
								</p>
								{item.description && (
									<p className="text-sm text-gray-500 mt-1">{item.description}</p>
								)}
							</div>
							<button
								onClick={() => handleDelete(item.id)}
								className="text-red-400 hover:text-red-600 text-sm"
							>
								Delete
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}