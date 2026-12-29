export function filterBooks(books, query) {
  return books.filter(book => book.title.startsWith(query))
}
