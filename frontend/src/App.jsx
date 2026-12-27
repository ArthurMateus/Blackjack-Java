import { useState } from 'react'
import { comprarCarta, criarPartida, pararPartida } from './api.js'
import Mao from './components/Mao.jsx'

const EM_ANDAMENTO = 'A partida ainda está em andamento.'

export default function App() {
  const [partida, setPartida] = useState(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const jogando = partida !== null && partida.resultado === EM_ANDAMENTO

  // Chama a API e guarda a partida que voltou
  async function jogar(acao) {
    setCarregando(true)
    setErro('')
    try {
      setPartida(await acao())
    } catch (e) {
      setErro(e.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main>
      <h1>Blackjack</h1>

      {partida && (
        <>
          <Mao titulo="Dealer" mao={partida.dealer} />
          <Mao titulo="Você" mao={partida.jogador} />
        </>
      )}

      <p className="resultado" role="status">{partida && !jogando && partida.resultado}</p>

      {jogando ? (
        <div className="botoes">
          <button
            disabled={carregando || partida.jogador.pontos >= 21}
            onClick={() => jogar(() => comprarCarta(partida.id))}
          >
            Comprar
          </button>
          <button disabled={carregando} onClick={() => jogar(() => pararPartida(partida.id))}>
            Parar
          </button>
        </div>
      ) : (
        <button disabled={carregando} onClick={() => jogar(criarPartida)}>
          Nova partida
        </button>
      )}

      {erro && <p role="alert">{erro}</p>}
    </main>
  )
}
