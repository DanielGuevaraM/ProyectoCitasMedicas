package org.example.ejemplospring.service;

import org.example.ejemplospring.model.Doctor;
import org.example.ejemplospring.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public List<Doctor> listarDoctores() {
        return doctorRepository.findAll();
    }

    public Optional<Doctor> buscarDoctor(Long id) {
        return doctorRepository.findById(id);
    }
}
