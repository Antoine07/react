import { test, expect } from 'vitest'
import { studentSchema } from './schema.js'

test('une inscription conforme est acceptée', () => {
  const valid = { firstName: 'Ada', age: 18, email: 'ada@example.org' }
  expect(studentSchema.safeParse(valid).success).toBe(true)
})
