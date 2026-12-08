/* Imports */
import { test } from 'vitest'
import { json as imported_json } from './index.js'

// Capture the export once to keep Vite module getters out of the timed loop.
const json = imported_json

/* Benchmark */
test('json', async ({ bench }) => {
	await bench('json.parse', () => json.parse('{"a":1}')).run()
	await bench('json.is_valid', () => json.is_valid('Forbidden')).run()
})
