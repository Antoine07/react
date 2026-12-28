import { filterStudents } from './model.js'

const students = [{ name: 'Ada' }, { name: 'Lin' }]
console.log(filterStudents(students, ' LIN '))
console.log(filterStudents(students, 'in'))
console.log(filterStudents(students, ''))
console.log('Liste d’origine', students)
