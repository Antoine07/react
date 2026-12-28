// Serveur fictif. Chaque lecture renvoie une copie indépendante du cache.
const groups = {
  A: { name: 'Ada', completed: 2, read: 0 },
  B: { name: 'Lin', completed: 0, read: 0 }
}
const wait = () => new Promise(resolve => setTimeout(resolve, 350))

export async function readGroup(group) {
  await wait()
  groups[group].read += 1
  return { ...groups[group] }
}

export async function validateExercise(group) {
  await wait()
  groups[group].completed = Math.min(5, groups[group].completed + 1)
}
