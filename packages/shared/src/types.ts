export interface SessionTokens {
	success: true
	access: string
	refresh: string
}

export interface ApiFailure {
	success: false
}

interface UpcProductStore {
	store: string
	price: string
	url?: string
}

export interface UpcProduct {
	added_time: string
	modified_time: string
	title: string
	barcode: string
	alias?: string
	description?: string
	brand?: string
	manufacturer?: string
	msrp?: string
	ASIN?: string
	category?: string
	categories?: string
	stores?: UpcProductStore[]
	metadata?: Record<string, string>
	images?: string[]
	reviews?: {
		thumbsup: number
		thumbsdown: number
	}
}

export type FilterValue = {
	id: string
	label: string
}

export type FilterSpec = {
	id: string
	label: string
	values: FilterValue[]
}

export type FilterSelectRef = {
	open: () => void
	close: () => void
	toggle: () => void
	getSelected: () => FilterValue[]
	setSelected: (values: FilterValue[]) => void
	clear: () => void
}

export type JSONValue =
	| string
	| number
	| boolean
	| null
	| JSONValue[]
	| { [key: string]: JSONValue }

export type ShoppingListItemType = {
	barcode: string
	name: string
	quantity: number
	unitPrice: number
}

export interface ShoppingListState {
	shoppingList: ShoppingListItemType[]
	addItem: (item: ShoppingListItemType) => boolean
	removeItem: (id: number) => boolean
	editItem: (id: number, item: ShoppingListItemType) => boolean
	clearList: () => void
}

export interface ShoppingListStorage {
	getItem: (name: string) => object | string | number | null
	setItem: (name: string, value: string) => void
	removeItem: (name: string) => void
}

export type StorageItem = {
	key: string
	value: string | undefined
}

export type SessionResponse = {
	success: boolean
	access?: string
	refresh?: string
}
