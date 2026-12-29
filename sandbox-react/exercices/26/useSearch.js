import { useState } from 'react'
import { filterBooks } from './model.js'

export function useSearch(books) {
  const [query, setQuery] = useState('')
  const visibleBooks = filterBooks(books, query)
  return { query, setQuery, visibleBooks }
}
