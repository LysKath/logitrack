package com.logitrack.backend.controller;

import com.logitrack.backend.model.Veiculo;
import com.logitrack.backend.service.VeiculoService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/veiculos")
@CrossOrigin
public class VeiculoController {

    private final VeiculoService service;

    public VeiculoController(VeiculoService service){
        this.service = service;
    }

    @GetMapping
    public List<Veiculo> listar(){
        return service.listar();
    }
}
