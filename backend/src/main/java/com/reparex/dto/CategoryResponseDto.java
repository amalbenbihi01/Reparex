package com.reparex.dto;

import com.reparex.entity.Category;

public class CategoryResponseDto {

    private Long id;
    private String code;
    private String name;
    private String icon;
    private String description;
    private Boolean isActive;
    private Integer displayOrder;

    public CategoryResponseDto() {
    }

    public CategoryResponseDto(Long id, String code, String name, String icon, String description, Boolean isActive, Integer displayOrder) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.icon = icon;
        this.description = description;
        this.isActive = isActive;
        this.displayOrder = displayOrder;
    }

    public static CategoryResponseDto fromEntity(Category category) {
        if (category == null) {
            return null;
        }
        return new CategoryResponseDto(
            category.getId(),
            category.getCode(),
            category.getName(),
            category.getIcon(),
            category.getDescription(),
            category.getIsActive(),
            category.getDisplayOrder()
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }
}
