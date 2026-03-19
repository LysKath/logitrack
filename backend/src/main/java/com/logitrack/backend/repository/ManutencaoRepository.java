package com.logitrack.backend.repository;

import com.logitrack.backend.model.Manutencao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface ManutencaoRepository extends JpaRepository<Manutencao, Long> {

    @Query(value = "SELECT * FROM manutencoes ORDER BY data_inicio ASC", nativeQuery = true)
    List<Manutencao> proximasManutencoes();

    @Query("SELECT SUM(m.custoEstimado) FROM Manutencao m WHERE MONTH(m.dataInicio) = MONTH(CURRENT_DATE) AND YEAR(m.dataInicio) = YEAR(CURRENT_DATE)")
    BigDecimal projecaoFinanceira();


}