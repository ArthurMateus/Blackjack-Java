// O \uFE0E pede ao navegador o símbolo como texto, e não como emoji.
const SIMBOLOS = {
  Copas: '♥\uFE0E',
  Ouros: '♦\uFE0E',
  Espadas: '♠\uFE0E',
  Paus: '♣\uFE0E',
}

// O backend manda os valores de 1 a 13. Estes são os que têm letra e nome.
const LETRAS = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' }
const NOMES = { 1: 'Ás', 11: 'Valete', 12: 'Dama', 13: 'Rei' }

export default function Carta({ carta, ordem }) {
  const letra = LETRAS[carta.valor] ?? carta.valor
  const nome = NOMES[carta.valor] ?? carta.valor
  const simbolo = SIMBOLOS[carta.naipe]
  const vermelha = carta.naipe === 'Copas' || carta.naipe === 'Ouros'

  return (
    <li
      className={vermelha ? 'carta carta-vermelha' : 'carta'}
      style={{ '--ordem': ordem }}
      role="img"
      aria-label={`${nome} de ${carta.naipe}`}
    >
      <span className="carta-canto">
        {letra}
        <small>{simbolo}</small>
      </span>
      <span className="carta-naipe">{simbolo}</span>
    </li>
  )
}
