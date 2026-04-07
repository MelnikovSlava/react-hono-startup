// Item DTO types for API communication
export interface Item {
	id: number
	title: string
	description: string | null
	completed: boolean
	createdAt: string
	updatedAt: string
}

export interface CreateItemDto {
	title: string
	description?: string | null
	completed?: boolean
}

export interface UpdateItemDto {
	title?: string
	description?: string | null
	completed?: boolean
}