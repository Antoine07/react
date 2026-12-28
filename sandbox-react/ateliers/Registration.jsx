import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { studentSchema } from './schema.js'

export default function Registration() {
  const [confirmed, setConfirmed] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(studentSchema)
  })

  function saveStudent(data) {
    setConfirmed(data.firstName)
  }

  return <form noValidate onSubmit={handleSubmit(saveStudent)}>
    <label>Prénom<input {...register('firstName')} aria-describedby="firstNameError" /></label>
    <p id="firstNameError" role="alert">{errors.firstName?.message}</p>
    <label>E-mail<input type="email" {...register('email')} aria-describedby="emailError" /></label>
    <p id="emailError" role="alert">{errors.email?.message}</p>
    <label>Âge<input type="number" {...register('age', { valueAsNumber: true })} aria-describedby="ageError" /></label>
    <p id="ageError" role="alert">{errors.age?.message}</p>
    <button>Confirmer</button>
    <p role="status">Dernière confirmation · {confirmed || 'aucune'}</p>
  </form>
}
