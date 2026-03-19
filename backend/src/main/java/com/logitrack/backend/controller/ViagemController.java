package com.logitrack.backend.controller;

import com.logitrack.backend.model.Viagem;
import com.logitrack.backend.service.ViagemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/viagem")
@CrossOrigin
public class ViagemController {

    private final ViagemService service;

    public ViagemController(ViagemService service){
        this.service = service;
    }

    @GetMapping
    public List<Viagem> listar(){
        return service.listar();
    }

    @PostMapping
    public Viagem salvar(@RequestBody Viagem v){
        return service.salvar(v);
    }

    @PutMapping("/{id}")
    public Viagem atualizar(@PathVariable Long id, @RequestBody Viagem v){
        v.setId(id);
        return service.salvar(v);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id){
        service.deletar(id);
    }

}
