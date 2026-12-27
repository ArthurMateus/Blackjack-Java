# Blackjack

Projeto de estudo: um jogo de blackjack com API em Java (Spring Boot) e tela em React.

## Como rodar

Precisa de Java 17+ e Node.js 22+.

Backend, na pasta do projeto:

```
.\mvnw spring-boot:run
```

Front-end, em outro terminal:

```
cd frontend
npm install
npm run dev
```

Depois é só abrir http://localhost:5173.

## Rotas

- `POST /partidas` cria uma partida
- `GET /partidas/{id}` mostra a partida
- `POST /partidas/{id}/comprar` compra uma carta
- `POST /partidas/{id}/parar` para, e o dealer joga até 17
- `GET /baralho` mostra um baralho embaralhado

As partidas ficam na memória e somem quando o servidor reinicia.
