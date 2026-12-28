function Counter() {
  const [visible, setVisible] = React.useState(false)

  if (!visible) {
    return <button onClick={() => setVisible(true)}>
      Afficher le compteur
    </button>
  }

  const [count, setCount] = React.useState(0)

  return (
    <section>
      <output>{count}</output>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </section>
  )
}
