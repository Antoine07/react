import { studentSchema } from './badge.js'

const student = { firstName: 'Ada', age: 18, email: 'ada@example.org' }
console.log(studentSchema.safeParse(student))
// TODO Essayer les trois âges et un prénom de 21 caractères.
