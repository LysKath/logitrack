package com.logitrack.backend.repository;

import com.logitrack.backend.model.Viagem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface ViagemRepository extends JpaRepository<Viagem, Long> {

    @Query("SELECT COALESCE(SUM(v.kmPercorrida), 0) FROM Viagem v")
    BigDecimal totalKm();

    @Query("""
    SELECT v.veiculo.tipo, COUNT(v)
    FROM Viagem v
    GROUP BY v.veiculo.tipo
    """)
    List<Object[]> volumePorCategoria();

    @Query("""
    SELECT v.veiculo.modelo, SUM(v.kmPercorrida)
    FROM Viagem v
    GROUP BY v.veiculo.modelo
    ORDER BY SUM(v.kmPercorrida) DESC
    """)
        List<Object[]> rankingUtilizacao();

}