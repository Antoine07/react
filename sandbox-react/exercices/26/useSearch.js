import { useState } from 'react'
import { filterStudents } from './model.js'

export function useSearch(students) {
  const [query, setQuery] = useState('')
  const visibleStudents = filterStudents(students, query)
  return { query, setQuery, visibleStudents }
}
