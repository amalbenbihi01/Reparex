package com.reparex.controller;

import com.reparex.config.SecurityConfig;
import com.reparex.dto.CategoryResponseDto;
import com.reparex.exception.ResourceNotFoundException;
import com.reparex.service.CategoryService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CategoryController.class)
@Import(SecurityConfig.class)
class CategoryControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CategoryService categoryService;

    @Test
    void shouldReturnAllCategories() throws Exception {
        CategoryResponseDto cat1 = new CategoryResponseDto(1L, "SMARTPHONE", "Smartphones", "phone-outline", "Desc", true, 1);
        CategoryResponseDto cat2 = new CategoryResponseDto(2L, "PLOMBERIE", "Plomberie", "water-outline", "Desc", true, 2);

        when(categoryService.getAllActiveCategories()).thenReturn(List.of(cat1, cat2));

        mockMvc.perform(get("/api/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].code").value("SMARTPHONE"))
                .andExpect(jsonPath("$[1].code").value("PLOMBERIE"));
    }

    @Test
    void shouldReturnCategoryById() throws Exception {
        CategoryResponseDto cat = new CategoryResponseDto(1L, "SMARTPHONE", "Smartphones", "phone-outline", "Desc", true, 1);

        when(categoryService.getCategoryById(1L)).thenReturn(cat);

        mockMvc.perform(get("/api/categories/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Smartphones"));
    }

    @Test
    void shouldReturn404WhenCategoryNotFound() throws Exception {
        when(categoryService.getCategoryById(999L))
                .thenThrow(new ResourceNotFoundException("Catégorie", "id", 999L));

        mockMvc.perform(get("/api/categories/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.error").value("Not Found"));
    }
}
