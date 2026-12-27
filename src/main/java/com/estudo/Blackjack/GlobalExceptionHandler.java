package com.estudo.Blackjack;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(PartidaNaoEncontradaException.class) 
    @ResponseStatus(HttpStatus.NOT_FOUND)          
    public Map<String, String> tratar(PartidaNaoEncontradaException e) { 
        return Map.of("mensagem", e.getMessage());
    }
    @ExceptionHandler(IllegalStateException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public Map<String, String> tratar(IllegalStateException e) {
        return Map.of("mensagem", e.getMessage());
    }
}