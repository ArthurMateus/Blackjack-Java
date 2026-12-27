package com.estudo.Blackjack;

import java.util.HashMap;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class PartidaService {
    private final Map<Long, Partida> partidas = new HashMap<>();
    private long proximoId = 1;

    private final BaralhoService baralhoService;

    public PartidaService(BaralhoService baralhoService) {
        this.baralhoService = baralhoService;
    }

    public Partida criarPartida() {
        Partida partida = new Partida(proximoId, baralhoService.getBaralho());
        partidas.put(proximoId, partida);
        proximoId++;
        return partida;
    }

    public Partida getPartida(long id) {
        Partida partida = partidas.get(id);
        if (partida == null) {
            throw new PartidaNaoEncontradaException(id);
        }
        return partida;
    }
}
