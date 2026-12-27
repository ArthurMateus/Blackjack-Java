import Carta from './Carta.jsx'

export default function Mao({ titulo, mao }) {
  return (
    <section>
      <h2>{titulo}: {mao.pontos}</h2>
      <ul className="cartas">
        {mao.cartas.map((carta) => (
          <Carta key={carta.naipe + carta.valor} carta={carta} />
        ))}
      </ul>
    </section>
  )
}
