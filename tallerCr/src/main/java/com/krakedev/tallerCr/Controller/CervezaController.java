package com.krakedev.tallerCr.Controller;

import com.krakedev.tallerCr.entidades.Cerveza;
import com.krakedev.tallerCr.repositorio.CervezaRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/auth/items")
public class CervezaController {

    @Autowired
    private CervezaRepository cervezaRepository;

    @GetMapping
    public ResponseEntity<List<Cerveza>> listarTodas() {
        return ResponseEntity.ok(cervezaRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> guardarCerveza(
            @RequestParam("nombre") String nombre,
            @RequestParam("estilo") String estilo,
            @RequestParam("foto") MultipartFile archivoFoto) {
        
        try {
            if (archivoFoto.isEmpty()) {
                return ResponseEntity.badRequest().body("La foto es obligatoria.");
            }

            Cerveza nuevaCerveza = new Cerveza();
            nuevaCerveza.setNombre(nombre);
            nuevaCerveza.setEstilo(estilo);
            nuevaCerveza.setMimeType(archivoFoto.getContentType()); 
            nuevaCerveza.setFoto(archivoFoto.getBytes()); 

            cervezaRepository.save(nuevaCerveza);
            return ResponseEntity.ok().body("{\"mensaje\": \"Cerveza guardada exitosamente en la BD\"}");

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Error al procesar el archivo binario: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> editarCerveza(
            @PathVariable("id") Integer id,
            @RequestParam("nombre") String nombre,
            @RequestParam("estilo") String estilo,
            @RequestParam(value = "foto", required = false) MultipartFile archivoFoto) {
        
        try {
            Optional<Cerveza> cervezaOptional = cervezaRepository.findById(id);
            if (cervezaOptional.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Cerveza cervezaExistente = cervezaOptional.get();
            cervezaExistente.setNombre(nombre);
            cervezaExistente.setEstilo(estilo);

            if (archivoFoto != null && !archivoFoto.isEmpty()) {
                cervezaExistente.setMimeType(archivoFoto.getContentType());
                cervezaExistente.setFoto(archivoFoto.getBytes());
            }

            cervezaRepository.save(cervezaExistente);
	        return ResponseEntity.ok().body("{\"mensaje\": \"Cerveza actualizada correctamente en la BD\"}");

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Error al procesar la nueva foto: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarCerveza(@PathVariable("id") Integer id) {
        Optional<Cerveza> cervezaOptional = cervezaRepository.findById(id);
        
        if (cervezaOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        cervezaRepository.deleteById(id);
        return ResponseEntity.ok().body("{\"mensaje\": \"Cerveza eliminada correctamente de la BD\"}");
    }
}