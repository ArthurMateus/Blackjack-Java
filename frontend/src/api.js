async function enviar(caminho) {
  const resposta = await fetch(caminho, { method: 'POST' })
  const corpo = await resposta.json().catch(() => null)

  if (!resposta.ok) {
    throw new Error(corpo?.mensagem ?? 'Erro ao falar com o servidor. O backend está ligado?')
  }
  return corpo
}

export const criarPartida = () => enviar('/partidas')
export const comprarCarta = (id) => enviar(`/partidas/${id}/comprar`)
export const pararPartida = (id) => enviar(`/partidas/${id}/parar`)
