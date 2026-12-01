package com.reparex.dto;

import java.time.OffsetDateTime;

public class HealthResponseDto {

    private String status;
    private String service;
    private String version;
    private OffsetDateTime timestamp;

    public HealthResponseDto() {
    }

    public HealthResponseDto(String status, String service, String version, OffsetDateTime timestamp) {
        this.status = status;
        this.service = service;
        this.version = version;
        this.timestamp = timestamp;
    }

    public static HealthResponseDto up(String service, String version) {
        return new HealthResponseDto("UP", service, version, OffsetDateTime.now());
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getService() {
        return service;
    }

    public void setService(String service) {
        this.service = service;
    }

    public String getVersion() {
        return version;
    }

    public void setVersion(String version) {
        this.version = version;
    }

    public OffsetDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(OffsetDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
