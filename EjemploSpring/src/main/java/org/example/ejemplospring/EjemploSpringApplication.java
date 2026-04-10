package org.example.ejemplospring;

import org.example.ejemplospring.model.Doctor;
import org.example.ejemplospring.model.Usuario;
import org.example.ejemplospring.repository.DoctorRepository;
import org.example.ejemplospring.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class EjemploSpringApplication {

    public static void main(String[] args) {
        SpringApplication.run(EjemploSpringApplication.class, args);
    }

    @Bean
    CommandLineRunner init(UsuarioRepository usuarioRepository, DoctorRepository doctorRepository) {
        return args -> {
            if (usuarioRepository.findByEmailAndPassword("admin@email.com", "1234").isEmpty()) {
                Usuario usuario = new Usuario("Admin", "Operador", "admin@email.com", "1234");
                usuarioRepository.save(usuario);
            }

            if (doctorRepository.count() == 0) {
                doctorRepository.save(new Doctor("Dr. Alejandro Perez", "Cardiología"));
                doctorRepository.save(new Doctor("Dra. María González", "Pediatría"));
                doctorRepository.save(new Doctor("Dr. Carlos Rodríguez", "Neurología"));
                doctorRepository.save(new Doctor("Dra. Ana Martínez", "Medicina General"));
            }
        };
    }
}
