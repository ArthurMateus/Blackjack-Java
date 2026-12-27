package com.estudo.Blackjack;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PartidaController {

    private final PartidaService partidaService;

    public PartidaController(PartidaService partidaService) {
        this.partidaService = partidaService;
    }

    @PostMapping("/partidas")
    public Partida criarPartida() {
        return partidaService.criarPartida();
    }
    @GetMapping("/partidas/{id}")
    public Partida getPartida(@PathVariable long id) {
        return partidaService.getPartida(id);
    }
    @PostMapping("/partidas/{id}/comprar")
    public Partida comprarCarta(@PathVariable long id) {
        Partida partida = partidaService.getPartida(id);
        partida.comprar();
        return partida;
    }
    @PostMapping("/partidas/{id}/parar")
    public Partida parar(@PathVariable long id) {
        Partida partida = partidaService.getPartida(id);
        partida.parar();
        return partida;
    }
}
