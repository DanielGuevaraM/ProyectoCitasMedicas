package org.example.ejemplospring.repository;

import org.example.ejemplospring.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
}
