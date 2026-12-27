import { useState } from 'react'
import { comprarCarta, criarPartida, pararPartida } from './api.js'
import Mao from './components/Mao.jsx'

const EM_ANDAMENTO = 'A partida ainda está em andamento.'
const PLACAR_ZERADO = { vitorias: 0, empates: 0, derrotas: 0 }

// Descobre em qual coluna do placar o resultado entra.
function tipoDoResultado(resultado) {
  if (resultado.includes('ganhou')) return 'vitorias'
  if (resultado.includes('perdeu')) return 'derrotas'
  return 'empates'
}

export default function App() {
  const [partida, setPartida] = useState(null)
  const [placar, setPlacar] = useState(PLACAR_ZERADO)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const terminou = partida !== null && partida.resultado !== EM_ANDAMENTO
  const jogando = partida !== null && !terminou

  // As três ações fazem a mesma coisa: chamam a API e guardam a partida que voltou.
  // As regras do jogo ficam todas no backend.
  async function jogar(acao) {
    setCarregando(true)
    setErro('')
    try {
      const atualizada = await acao()
      setPartida(atualizada)
      if (atualizada.resultado !== EM_ANDAMENTO) {
        const tipo = tipoDoResultado(atualizada.resultado)
        setPlacar((atual) => ({ ...atual, [tipo]: atual[tipo] + 1 }))
      }
    } catch (e) {
      setErro(e.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="mesa">
      <header className="topo">
        <h1>Blackjack</h1>
        <dl className="placar">
          <div><dt>Vitórias</dt><dd>{placar.vitorias}</dd></div>
          <div><dt>Empates</dt><dd>{placar.empates}</dd></div>
          <div><dt>Derrotas</dt><dd>{placar.derrotas}</dd></div>
        </dl>
      </header>

      <div className="feltro">
        <div className="lugar">
          {partida && <Mao key={`dealer-${partida.id}`} titulo="Dealer" mao={partida.dealer} cartaVirada={jogando} />}
        </div>

        <svg className="arco" viewBox="0 0 600 92" role="img" aria-label="O dealer compra até 17">
          <path id="curva" d="M 20 16 Q 300 116 580 16" />
          <text><textPath href="#curva" startOffset="50%">O DEALER COMPRA ATÉ 17</textPath></text>
        </svg>

        <p className={terminou ? `aviso aviso-${tipoDoResultado(partida.resultado)}` : 'aviso'} aria-live="polite">
          {!partida && 'Chegue o mais perto de 21 sem passar.'}
          {jogando && (partida.jogador.pontos === 21 ? 'Você fez 21! Agora é só parar.' : 'Sua vez: comprar ou parar?')}
          {terminou && partida.resultado}
        </p>

        <div className="lugar">
          {partida && <Mao key={`jogador-${partida.id}`} titulo="Você" mao={partida.jogador} />}
        </div>
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}

      <div className="acoes">
        {jogando ? (
          <>
            <button
              className="botao botao-principal"
              disabled={carregando || partida.jogador.pontos >= 21}
              onClick={() => jogar(() => comprarCarta(partida.id))}
            >
              Comprar
            </button>
            <button className="botao" disabled={carregando} onClick={() => jogar(() => pararPartida(partida.id))}>
              Parar
            </button>
          </>
        ) : (
          <button className="botao botao-principal" disabled={carregando} onClick={() => jogar(criarPartida)}>
            {partida ? 'Jogar de novo' : 'Dar as cartas'}
          </button>
        )}
      </div>
    </main>
  )
}
