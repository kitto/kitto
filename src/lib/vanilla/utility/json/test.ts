import { describe, it, expect } from 'vitest'
import { json } from './index.js'

describe('json.parse', () => {
	it('should return the parsed value', () => {
		expect(json.parse('{"a":1}')).toEqual({ a: 1 })
		expect(json.parse('[1,2]')).toEqual([1, 2])
		expect(json.parse('"text"')).toBe('text')
	})

	it('should return null for a JSON null', () => {
		expect(json.parse('null')).toBeNull()
	})

	it('should return undefined when the text is not JSON', () => {
		expect(json.parse('Forbidden')).toBeUndefined()
		expect(json.parse('{"a":')).toBeUndefined()
		expect(json.parse('')).toBeUndefined()
	})

	it('should return undefined for a missing value', () => {
		expect(json.parse(null)).toBeUndefined()
		expect(json.parse(undefined)).toBeUndefined()
	})
})

describe('json.is_valid', () => {
	it('should be true for valid JSON', () => {
		expect(json.is_valid('{"a":1}')).toBe(true)
		expect(json.is_valid('null')).toBe(true)
		expect(json.is_valid('0')).toBe(true)
	})

	it('should be false for anything else', () => {
		expect(json.is_valid('Forbidden')).toBe(false)
		expect(json.is_valid('')).toBe(false)
		expect(json.is_valid(null)).toBe(false)
		expect(json.is_valid(undefined)).toBe(false)
	})
})
