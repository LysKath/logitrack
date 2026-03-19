package com.logitrack.backend.service;

import com.logitrack.backend.model.Manutencao;
import com.logitrack.backend.model.Viagem;
import com.logitrack.backend.repository.ManutencaoRepository;
import com.logitrack.backend.repository.ViagemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ViagemService {

        private final ViagemRepository repository;

        public ViagemService(ViagemRepository repository){
            this.repository = repository;
        }

        public List<Viagem> listar(){
            return repository.findAll();
        }

        public Viagem salvar(Viagem v){
            return repository.save(v);
        }

        public void deletar(Long id){
            repository.deleteById(id);
        }

    }
