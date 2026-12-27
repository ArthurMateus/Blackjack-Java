# Blackjack

Jogo de blackjack (21) com API em **Java + Spring Boot** e interface em **React**.
Projeto de estudo: as regras do jogo ficam todas no backend, e o front-end só mostra o que a API responde.

## Como rodar

Você precisa do **Java 17** ou mais novo e do **Node.js 22** ou mais novo. São dois terminais.

**1. Backend** (na pasta do projeto, porta 8080)

```powershell
.\mvnw spring-boot:run
```

No Linux ou no macOS, use `sh mvnw spring-boot:run`.

**2. Front-end** (porta 5173)

```powershell
cd frontend
npm install
npm run dev
```

Abra <http://localhost:5173>.

## Regras

- O jogador recebe duas cartas, e o dealer, uma.
- Valete, Dama e Rei valem 10. O Ás vale 11, ou 1 quando a mão passaria de 21.
- O jogador compra enquanto tiver menos de 21 e não tiver parado.
- Quando o jogador para, o dealer compra até ter 17 ou mais.
- Quem passa de 21 perde. Pontos iguais dão empate.

## API

| Método | Rota | O que faz |
|---|---|---|
| `POST` | `/partidas` | Cria uma partida e dá as cartas |
| `GET` | `/partidas/{id}` | Mostra uma partida |
| `POST` | `/partidas/{id}/comprar` | O jogador compra uma carta |
| `POST` | `/partidas/{id}/parar` | O jogador para e o dealer joga |
| `GET` | `/baralho` | Mostra um baralho novo, embaralhado |

Os erros voltam no formato `{"mensagem": "..."}`:

- **404**: a partida não existe.
- **409**: a jogada não é permitida agora, como comprar depois de parar.

## Organização

```
src/main/java/com/estudo/Blackjack/
  PartidaController, BaralhoController   rotas da API
  PartidaService, BaralhoService         guardam as partidas e montam o baralho
  Partida, Mao, Carta                    regras do jogo
  Embaralhador, EmbaralhadorAleatorio    interface e implementação do embaralhamento
  GlobalExceptionHandler                 transforma exceções em 404 e 409

frontend/src/
  api.js                                 chamadas ao backend
  App.jsx                                estado da partida, placar e botões
  components/Mao.jsx, Carta.jsx          desenho das mãos e das cartas
```

## Limitações

As partidas ficam só na memória do servidor e somem quando ele reinicia. O placar fica só na página e zera ao recarregar.
