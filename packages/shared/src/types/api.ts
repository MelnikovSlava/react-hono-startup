// API response wrapper types
export interface ApiSuccess<T> {
	data: T
	ok: true
}

export interface ApiError {
	error: string
	message?: string
	ok: false
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

// Pagination
export interface PaginatedResponse<T> {
	items: T[]
	total: number
	page: number
	pageSize: number
}
