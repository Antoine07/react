import { useState } from 'react'
import { z } from 'zod'
import { studentSchema } from './schema.js'

export default function Validation() {
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const result = studentSchema.safeParse({
      firstName: form.elements.firstName.value,
      email: form.elements.email.value,
      age: form.elements.age.valueAsNumber
    })
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors)
      return
    }
    setErrors({})
    setConfirmed(result.data.firstName)
  }

  return <form noValidate onSubmit={handleSubmit}>
    <label>Prénom<input name="firstName" aria-describedby="firstNameError" /></label>
    <p id="firstNameError" role="alert">{errors.firstName?.[0]}</p>
    <label>E-mail<input name="email" type="email" aria-describedby="emailError" /></label>
    <p id="emailError" role="alert">{errors.email?.[0]}</p>
    <label>Âge<input name="age" type="number" aria-describedby="ageError" /></label>
    <p id="ageError" role="alert">{errors.age?.[0]}</p>
    <button>Confirmer</button>
    <p role="status">Dernière confirmation · {confirmed || 'aucune'}</p>
  </form>
}
