import { studentSchema } from './badge.js'

const student = { firstName: 'Ada', age: 18, email: 'ada@example.org' }
console.log(studentSchema.safeParse(student))
