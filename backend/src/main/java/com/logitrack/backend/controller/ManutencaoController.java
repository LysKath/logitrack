package com.logitrack.backend.controller;

import com.logitrack.backend.model.Manutencao;
import com.logitrack.backend.repository.ManutencaoRepository;
import com.logitrack.backend.service.ManutencaoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/manutencao")
@CrossOrigin
public class ManutencaoController {

    private final ManutencaoService service;
    private final ManutencaoRepository repository;

    public ManutencaoController(ManutencaoService service, ManutencaoRepository repository){
        this.service = service;
        this.repository = repository;
    }

    @GetMapping
    public List<Manutencao> listar(){
        return service.listar();
    }

    @PostMapping
    public Manutencao salvar(@RequestBody Manutencao m){
        return repository.save(m);
    }

    @PutMapping("/{id}")
    public Manutencao atualizar(@PathVariable Long id, @RequestBody Manutencao m){
        m.setId(id);
        return repository.save(m);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id){
        repository.deleteById(id);
    }
}
