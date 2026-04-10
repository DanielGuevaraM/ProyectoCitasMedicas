package org.example.ejemplospring.service;

import org.example.ejemplospring.model.Cita;
import org.example.ejemplospring.model.Doctor;
import org.example.ejemplospring.repository.CitaRepository;
import org.example.ejemplospring.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CitaService {

    private final CitaRepository citaRepository;
    private final DoctorRepository doctorRepository;

    public CitaService(CitaRepository citaRepository, DoctorRepository doctorRepository) {
        this.citaRepository = citaRepository;
        this.doctorRepository = doctorRepository;
    }

    public Cita guardarCita(Cita cita) {
        if (cita.getDoctor() != null && cita.getDoctor().getId() != null) {
            
            // Verificacion de disponibilidad de horario
            boolean yaExiste = citaRepository.existsByDoctorIdAndFechaCitaAndHoraCita(
                cita.getDoctor().getId(), cita.getFechaCita(), cita.getHoraCita()
            );
            if(yaExiste) {
                throw new IllegalStateException("El doctor ya tiene una cita asignada para esta fecha y hora.");
            }

            Doctor doctor = doctorRepository.findById(cita.getDoctor().getId())
                    .orElseThrow(() -> new IllegalArgumentException("Doctor no encontrado"));
            cita.setDoctor(doctor);
        }
        return citaRepository.save(cita);
    }

    public List<Cita> listarCitas() {
        return citaRepository.findAll();
    }

    public void eliminarCita(Long id) {
        citaRepository.deleteById(id);
    }
}
