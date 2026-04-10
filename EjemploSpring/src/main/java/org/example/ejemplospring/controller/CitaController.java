package org.example.ejemplospring.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.example.ejemplospring.model.Cita;
import org.example.ejemplospring.service.CitaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/citas")
public class CitaController {

    private final CitaService citaService;

    public CitaController(CitaService citaService) {
        this.citaService = citaService;
    }

    @PostMapping
    @Operation(summary = "Crear nueva cita", description = "Guarda una cita médica en la base de datos")
    @ApiResponse(responseCode = "201", description = "Cita creada con éxito")
    public ResponseEntity<?> asignarCita(@RequestBody Cita cita) {
        try {
            Cita nuevaCita = citaService.guardarCita(cita);
            return ResponseEntity.status(201).body(nuevaCita);
        } catch (IllegalStateException ise) {
            return ResponseEntity.status(409).body(ise.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping
    @Operation(summary = "Listar citas", description = "Retorna todas las citas médicas")
    @ApiResponse(responseCode = "200", description = "Citas listadas con éxito")
    public ResponseEntity<List<Cita>> listarCitas() {
        return ResponseEntity.ok(citaService.listarCitas());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar cita", description = "Elimina una cita médica de la base de datos por su ID")
    @ApiResponse(responseCode = "204", description = "Cita eliminada con éxito")
    public ResponseEntity<?> eliminarCita(@PathVariable("id") Long id) {
        try {
            citaService.eliminarCita(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
