export function filterStudents(students, query) {
  const searchTerm = query.trim().toLowerCase()
  return students.filter(student => student.name.toLowerCase().includes(searchTerm))
}
