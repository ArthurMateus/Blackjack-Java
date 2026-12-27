package com.estudo.Blackjack;

import java.util.List;

public class Partida {
    private final List<Carta> baralho;
    private final Mao jogador = new Mao();
    private final long id;
    private final Mao dealer = new Mao();
    private boolean parou = false;

    public void comprar() {
        if (jogador.getPontos() < 21 && !parou) {
            jogador.adicionar(baralho.remove(0));
        }
        else {
            throw new IllegalStateException("Não é possível comprar cartas com pontuação igual ou superior a 21.");
        }
    }
    public Partida(long id, List<Carta> baralho) {
        this.id = id;
        this.baralho = baralho;
        jogador.adicionar(baralho.remove(0));
        jogador.adicionar(baralho.remove(0));
        dealer.adicionar(baralho.remove(0));
    }
    public Mao getJogador(){
        return jogador;
    }
    public long getId() {
        return id;
    }
    public Mao getDealer() {
        return dealer;
    }
    public void parar() {
        parou = true;
        while (dealer.getPontos() < 17) {
            dealer.adicionar(baralho.remove(0));
        }
    }
    public String getResultado() {
        int pontosJogador = jogador.getPontos();
        int pontosDealer = dealer.getPontos();

        if (pontosJogador > 21) {
            return "O jogador perdeu!";
        } else if (!parou) {
            return "A partida ainda está em andamento.";
        } else if (pontosDealer > 21) {
            return "O jogador ganhou!";
        } else if (pontosJogador > pontosDealer && pontosJogador <= 21) {
            return "O jogador ganhou!";
        } else if (pontosJogador < pontosDealer && pontosDealer <= 21) {
            return "O jogador perdeu!";
        } else {
            return "Empate!";
        }
    }
}
