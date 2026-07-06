package com.krakedev.tallerCr.repositorio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.krakedev.tallerCr.entidades.Cerveza;

@Repository
public interface CervezaRepository extends JpaRepository<Cerveza, Integer> {
}