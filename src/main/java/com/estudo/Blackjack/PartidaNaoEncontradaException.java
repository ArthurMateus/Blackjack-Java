package com.estudo.Blackjack;

public class PartidaNaoEncontradaException extends RuntimeException {
    public PartidaNaoEncontradaException(Long id) {
        super("Partida não encontrada: " + id);
    }
}