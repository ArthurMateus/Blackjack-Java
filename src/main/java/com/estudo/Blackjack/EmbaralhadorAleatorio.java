package com.estudo.Blackjack;

import java.util.Collections;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class EmbaralhadorAleatorio implements Embaralhador {
    @Override
    public void embaralhar(List<Carta> baralho) {
        Collections.shuffle(baralho);
    }
}
