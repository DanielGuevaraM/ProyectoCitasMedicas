package org.example.ejemplospring.repository;

import org.example.ejemplospring.model.Cita;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CitaRepository extends JpaRepository<Cita, Long> {
    boolean existsByDoctorIdAndFechaCitaAndHoraCita(Long doctorId, String fechaCita, String horaCita);
}
