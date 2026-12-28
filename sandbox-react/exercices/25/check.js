import { filterStudents } from './model.js'

const students = [{ name: 'Ada' }, { name: 'Lin' }]
console.log(filterStudents(students, ' LIN '))
console.log(filterStudents(students, ''))
console.log(students)
