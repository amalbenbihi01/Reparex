package com.reparex.service;

import com.reparex.dto.CategoryResponseDto;

import java.util.List;

public interface CategoryService {

    List<CategoryResponseDto> getAllActiveCategories();

    CategoryResponseDto getCategoryById(Long id);
}
