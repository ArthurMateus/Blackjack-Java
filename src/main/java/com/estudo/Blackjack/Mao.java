package com.estudo.Blackjack;

import java.util.List;
import java.util.ArrayList;

public class Mao {
    private List<Carta> cartas;

    public Mao() {
        this.cartas = new ArrayList<>();
    }

    public List<Carta> getCartas() {
        return this.cartas;
    }
    public void adicionar(Carta carta) {
        this.cartas.add(carta);
    }

    public int getPontos() {
        int pontos = 0;
        boolean temA = false;
        for (Carta carta : cartas) {
            if (carta.getValor().equals("1") && !temA) {
                temA = true;
                pontos += 11;
            } else {
                pontos += carta.getPontos();
            }
        }
        if (temA && pontos > 21) {
            pontos -= 10;
            temA = false;
        }
        return pontos;
    }
}
