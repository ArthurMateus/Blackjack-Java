package com.estudo.Blackjack;

import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class BaralhoService {
    private final Embaralhador embaralhador;

    public BaralhoService(Embaralhador embaralhador) {
        this.embaralhador = embaralhador;
    }
    public List<Carta> getBaralho() {
        List<Carta> baralho = new ArrayList<>();  
        String[] naipes = new String[]{"Copas", "Ouros", "Espadas", "Paus"};
        int[] valores = new int[]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13};
        for (String n : naipes) {
            for (int v : valores) {
                baralho.add(new Carta(n, v));
            }
        }
        embaralhador.embaralhar(baralho);
        return baralho;
    }
}

