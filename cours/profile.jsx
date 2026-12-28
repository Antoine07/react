function Profile() {
  const [name, setName] = React.useState('Ada')
  const [age, setAge] = React.useState(20)

  return (
    <main>
      <label htmlFor="name">Prénom</label>
      <div>
        <input id="name" value={name}
          onChange={event => setName(event.target.value)} />
        <button onClick={() => setAge(age + 1)}>Ajouter un an</button>
      </div>
      <p>1 · name = <output>{name}</output></p>
      <p>2 · age = <output>{age}</output></p>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Profile />)
