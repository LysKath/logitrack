package com.logitrack.backend.service;

import com.logitrack.backend.model.Veiculo;
import com.logitrack.backend.repository.VeiculoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VeiculoService {

    private final VeiculoRepository repository;

     public VeiculoService(VeiculoRepository repository){
        this.repository = repository;
     }

    public List<Veiculo> listar(){
        return repository.findAll();
    }
}
