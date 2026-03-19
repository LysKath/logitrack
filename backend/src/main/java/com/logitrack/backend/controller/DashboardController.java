package com.logitrack.backend.controller;

import com.logitrack.backend.repository.ManutencaoRepository;
import com.logitrack.backend.repository.ViagemRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin
public class DashboardController {

    private final ViagemRepository viagemRepo;
    private final ManutencaoRepository manutencaoRepo;

    public DashboardController(ViagemRepository viagemRepo, ManutencaoRepository manutencaoRepo) {
        this.viagemRepo = viagemRepo;
        this.manutencaoRepo = manutencaoRepo;
    }

    @GetMapping
    public Map<String, Object> dashboard(){

        Map<String, Object> data = new HashMap<>();

        data.put("totalKm", viagemRepo.totalKm());
        data.put("volumeCategoria", viagemRepo.volumePorCategoria());
        data.put("ranking", viagemRepo.rankingUtilizacao());
        data.put("manutencoes", manutencaoRepo.proximasManutencoes());
        data.put("projecaoFinanceira", manutencaoRepo.projecaoFinanceira());

        return data;
    }
}
