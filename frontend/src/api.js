// Todas as chamadas ao backend ficam aqui. Os componentes não conhecem as URLs.

async function enviar(caminho) {
  let resposta
  try {
    resposta = await fetch(caminho, { method: 'POST' })
  } catch {
    throw new Error('Não consegui falar com o servidor.')
  }

  // Se o corpo não for JSON (backend desligado, por exemplo), usa null.
  const corpo = await resposta.json().catch(() => null)

  if (!resposta.ok) {
    // "mensagem" é a chave que o GlobalExceptionHandler devolve.
    throw new Error(
      corpo?.mensagem ?? 'O servidor não respondeu. O backend está ligado na porta 8080?',
    )
  }
  return corpo
}

export const criarPartida = () => enviar('/partidas')
export const comprarCarta = (id) => enviar(`/partidas/${id}/comprar`)
export const pararPartida = (id) => enviar(`/partidas/${id}/parar`)
