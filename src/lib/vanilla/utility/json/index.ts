/**
 * @module json
 * @group Vanilla
 * @version 1.0.0
 * @remarks
 * JSON helpers that never throw, for text that may or may not be JSON, such
 * as a response body.
 *
 * @example
 * ```ts
 * import { json } from 'kitto'
 *
 * json.is_valid('{"a":1}') // true
 * json.is_valid('Forbidden') // false
 *
 * json.parse<{ a: number }>('{"a":1}') // { a: 1 }
 * json.parse('Forbidden') // undefined
 * ```
 */

/**
 * Parse a JSON string without throwing
 * @param value - The text to parse
 * @returns The parsed value, or undefined when the text is not JSON
 */
function parse<T = unknown>(value: string | null | undefined): T | undefined {
	if (typeof value !== 'string') return undefined

	try {
		return JSON.parse(value)
	} catch {
		return undefined
	}
}

/**
 * Check whether a string is valid JSON
 * @param value - The text to check
 * @returns True when the text parses as JSON
 */
function is_valid(value: string | null | undefined): boolean {
	// JSON has no undefined, so it can only mean the parse failed
	return parse(value) !== undefined
}

export const json = {
	is_valid,
	isValid: is_valid,
	parse
}
