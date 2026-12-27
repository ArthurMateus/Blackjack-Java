// \uFE0E faz o navegador mostrar o naipe como texto, e não como emoji
const SIMBOLOS = {
  Copas: '♥\uFE0E',
  Ouros: '♦\uFE0E',
  Espadas: '♠\uFE0E',
  Paus: '♣\uFE0E',
}
const LETRAS = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' }

export default function Carta({ carta }) {
  const vermelha = carta.naipe === 'Copas' || carta.naipe === 'Ouros'

  return (
    <li className={vermelha ? 'carta vermelha' : 'carta'}>
      <span>{LETRAS[carta.valor] ?? carta.valor}</span>
      <span>{SIMBOLOS[carta.naipe]}</span>
    </li>
  )
}
