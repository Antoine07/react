export function filterStudents(students, query) {
  return students.filter(student => student.name.startsWith(query))
}
