function Dish({ name, price = 8, children }) {
  return <article>
    <strong>{name} · {price} €</strong>
    <p>{children}</p>
  </article>
}

function Menu() {
  return <main>
    <Dish name="Risotto" price={12}>Riz et champignons</Dish>
    <Dish name="Soupe">Courge et noisettes</Dish>
  </main>
}

ReactDOM.createRoot(document.getElementById('root')).render(<Menu />)
