import Carta from './Carta.jsx'

export default function Mao({ titulo, mao, cartaVirada = false }) {
  return (
    <section className="mao">
      <h2>
        {titulo} <span className="pontos">{mao.pontos}</span>
      </h2>
      <ul className="cartas">
        {mao.cartas.map((carta, indice) => (
          <Carta key={`${carta.naipe}-${carta.valor}`} carta={carta} ordem={indice} />
        ))}
        {/* Só enfeite: o backend sorteia as outras cartas do dealer quando o jogador para. */}
        {cartaVirada && <li className="carta carta-verso" aria-hidden="true" />}
      </ul>
    </section>
  )
}
