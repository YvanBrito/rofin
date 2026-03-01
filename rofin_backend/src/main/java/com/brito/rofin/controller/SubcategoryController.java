package com.brito.rofin.controller;

import com.brito.rofin.dto.ErrorResponse;
import com.brito.rofin.dto.SubcategoryRequest;
import com.brito.rofin.entity.Subcategory;
import com.brito.rofin.security.CustomUserDetails;
import com.brito.rofin.service.SubcategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/subcategory")
@RequiredArgsConstructor
public class SubcategoryController {

  private final SubcategoryService subcategoryService;

  @PostMapping
  public ResponseEntity<?> saveSubcategory(@RequestBody SubcategoryRequest request,
      @AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      Subcategory subcategory = subcategoryService.save(request.getName(), request.getCategoryId(),
          userDetails.getEmail());
      return ResponseEntity.ok(subcategory);
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteSubcategoryById(@PathVariable Long id,
      @AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      subcategoryService.deleteSubcategory(id, userDetails.getEmail());
      return ResponseEntity.noContent().build();
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }
}
