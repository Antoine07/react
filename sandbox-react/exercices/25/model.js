export function filterStudents(students, query) {
  // TODO Normaliser la saisie et le nom sans modifier les données.
  return students.filter(student => student.name === query)
}
