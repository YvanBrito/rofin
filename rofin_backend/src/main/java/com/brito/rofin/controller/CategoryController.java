package com.brito.rofin.controller;

import com.brito.rofin.dto.CategoryRequest;
import com.brito.rofin.dto.ErrorResponse;
import com.brito.rofin.entity.Category;
import com.brito.rofin.security.CustomUserDetails;
import com.brito.rofin.service.CategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/category")
@RequiredArgsConstructor
@Validated
public class CategoryController {

  private final CategoryService categoryService;
  private static final Logger logger = LoggerFactory.getLogger(CategoryController.class);

  private ResponseEntity<?> validateUserDetails(CustomUserDetails userDetails) {
    if (userDetails == null || userDetails.getEmail() == null) {
      logger.warn("Tentativa de acesso sem autenticação válida");
      return ResponseEntity.badRequest()
          .body(new ErrorResponse("Usuário não autenticado"));
    }
    return null;
  }

  @PostMapping
  public ResponseEntity<?> saveCategory(@AuthenticationPrincipal CustomUserDetails userDetails,
      @Valid @RequestBody CategoryRequest request) {
    try {
      ResponseEntity<?> validationError = validateUserDetails(userDetails);
      if (validationError != null) {
        return validationError;
      }

      if (request.getName() == null || request.getName().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Nome da categoria é obrigatório"));
      }

      if (request.getType() == null || request.getType().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Tipo da categoria é obrigatório"));
      }

      Category category = categoryService.save(request.getName(), request.getType(), userDetails.getEmail());
      logger.info("Categoria criada com sucesso para usuário: {}", userDetails.getEmail());
      return ResponseEntity.ok(category);
    } catch (Exception e) {
      String userEmail = userDetails != null ? userDetails.getEmail() : "desconhecido";
      logger.error("Erro ao criar categoria para usuário: {}", userEmail, e);
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }

  @GetMapping
  public ResponseEntity<?> getAllCategoriesByUserEmail(@AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      ResponseEntity<?> validationError = validateUserDetails(userDetails);
      if (validationError != null) {
        return validationError;
      }

      List<Category> categories = categoryService.getAllCategories(userDetails.getEmail());
      logger.debug("Retornando {} categorias para usuário: {}", categories.size(), userDetails.getEmail());
      return ResponseEntity.ok(categories);
    } catch (Exception e) {
      String userEmail = userDetails != null ? userDetails.getEmail() : "desconhecido";
      logger.error("Erro ao buscar categorias para usuário: {}", userEmail, e);
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteCategoryById(@PathVariable Long id,
      @AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      ResponseEntity<?> validationError = validateUserDetails(userDetails);
      if (validationError != null) {
        return validationError;
      }

      if (id == null || id <= 0) {
        return ResponseEntity.badRequest().body(new ErrorResponse("ID da categoria inválido"));
      }

      categoryService.deleteCategory(id, userDetails.getEmail());
      logger.info("Categoria {} deletada com sucesso por usuário: {}", id, userDetails.getEmail());
      return ResponseEntity.noContent().build();
    } catch (Exception e) {
      String userEmail = userDetails != null ? userDetails.getEmail() : "desconhecido";
      logger.error("Erro ao deletar categoria {} para usuário: {}", id, userEmail, e);
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }
}