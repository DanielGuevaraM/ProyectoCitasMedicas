package org.example.ejemplospring.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import org.example.ejemplospring.model.Usuario;
import org.example.ejemplospring.service.UsuarioService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

//http://localhost:8080/swagger-ui/index.html

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    @Operation(
            summary = "Lista todos los usuarios",
            description = "Devuelve una lista de todos los usuarios registrados en el sistema."
    )
    @ApiResponse(responseCode = "200", description = "Lista obtenida correctamente")
    @ApiResponse(responseCode = "500", description = "Error en el servidor")
    public ResponseEntity<List<Usuario>> listar() {
        try {
            List<Usuario> usuarios = usuarioService.listar();
            return ResponseEntity.ok(usuarios);

        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(null);
        }
    }

    @PostMapping
    @Operation(
            summary = "Registra un nuevo usuario",
            description = "Crea un nuevo usuario en el sistema."
    )
    @ApiResponse(responseCode = "201", description = "Usuario registrado exitosamente")
    @ApiResponse(responseCode = "400", description = "Datos incompletos o formato inválido")
    @ApiResponse(responseCode = "409", description = "Usuario ya registrado")
    @ApiResponse(responseCode = "500", description = "Error en el servidor")
    public ResponseEntity<?> guardarUsuario(
            @Valid @RequestBody Usuario usuario
    ) {
        try {
            Usuario nuevoUsuario = usuarioService.guardarUsuario(usuario);
            return ResponseEntity.status(201).body(nuevoUsuario);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .contentType(MediaType.APPLICATION_JSON)
                    .body("{\"error\": \"Error en el servidor: " + e.getMessage() + "\"}");
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Elimina un usuario", description = "Elimina un usuario por su ID.")
    @ApiResponse(responseCode = "200", description = "Usuario eliminado exitosamente")
    @ApiResponse(responseCode = "404", description = "Usuario no encontrado")
    @ApiResponse(responseCode = "500", description = "Error en el servidor")
    public ResponseEntity<?> eliminarUsuario(@PathVariable Long id) {
        try {
            usuarioService.eliminarUsuario(id);
            return ResponseEntity.ok("{\"mensaje\": \"Usuario eliminado correctamente\"}");
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("{\"error\": \"Error en el servidor: " + e.getMessage() + "\"}");
        }
    }

    @PostMapping("/login")
    @Operation(summary = "Login de usuario", description = "Verifica las credenciales de un usuario")
    @ApiResponse(responseCode = "200", description = "Login exitoso")
    @ApiResponse(responseCode = "401", description = "Credenciales incorrectas")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        Optional<Usuario> usuario = usuarioService.login(email, password);

        if (usuario.isPresent()) {
            return ResponseEntity.ok(usuario.get());
        } else {
            return ResponseEntity.status(401).body("{\"error\": \"Credenciales incorrectas\"}");
        }
    }
}