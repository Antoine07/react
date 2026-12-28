async function registerStudent(previousMessage, formData) {
  const name = formData.get('name').trim()
  await new Promise(resolve => setTimeout(resolve, 1200))
  return name ? 'Inscription confirmée pour ' + name + '.' : 'Saisissez un nom.'
}

function SubmitButton() {
  const { pending } = ReactDOM.useFormStatus()
  return <button type="submit" disabled={pending}>
    {pending ? 'Envoi…' : 'Inscrire'}
  </button>
}

function Registration() {
  const [message, submit, pending] = React.useActionState(registerStudent, '')
  return <main>
    <form action={submit}>
      <label htmlFor="name">Nom de l’étudiant</label>
      <div>
        <input id="name" name="name" readOnly={pending} />
        <SubmitButton />
      </div>
    </form>
    <p role="status">{pending ? 'Veuillez patienter…' : message}</p>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Registration />)
