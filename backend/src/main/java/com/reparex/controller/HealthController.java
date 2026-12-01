package com.reparex.controller;

import com.reparex.dto.HealthResponseDto;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    @GetMapping
    public ResponseEntity<HealthResponseDto> checkHealth() {
        return ResponseEntity.ok(HealthResponseDto.up("RepareX Backend API", "1.0.0"));
    }
}
