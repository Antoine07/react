function SecretField() {
  const [visible, setVisible] = React.useState(false)

  return (
    <main>
      <label htmlFor="sample">Code fictif</label>
      <div>
        <input id="sample" readOnly value="exemple"
          type={visible ? 'text' : 'password'} />
        <button onClick={() => setVisible(!visible)}>
          {visible ? 'Masquer' : 'Afficher'}
        </button>
      </div>
      <p>visible = <output>{String(visible)}</output></p>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<SecretField />)
