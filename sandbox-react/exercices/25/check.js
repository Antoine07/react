import { filterBooks } from './model.js'

const books = [{ title: 'Dune' }, { title: 'Fondation' }]
console.log(filterBooks(books, ' UNE '))
console.log(filterBooks(books, 'du'))
console.log(filterBooks(books, ''))
console.log('Liste d’origine', books)
