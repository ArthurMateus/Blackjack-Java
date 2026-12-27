package com.estudo.Blackjack;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BaralhoController {

    private final BaralhoService baralhoService;

    public BaralhoController(BaralhoService baralhoService) {
        this.baralhoService = baralhoService;
    }
    @GetMapping("/baralho")
    public List<Carta> getBaralho() {
        return baralhoService.getBaralho();
    }
}