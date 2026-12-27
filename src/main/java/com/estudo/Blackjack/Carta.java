package com.estudo.Blackjack;

public class Carta {
    private String naipe;
    private String valor;
    private int numero;

    public Carta(String naipe, int valor) {
        this.naipe = naipe;
        this.valor = String.valueOf(valor);
        this.numero = valor;
    }

    public String getNaipe() {
        return naipe;
    }

    public String getValor() {
        return valor;
    }
    public int getPontos() {
        if (numero >= 10) {
            return 10;
        } else {
            return numero;
        }
    }
}