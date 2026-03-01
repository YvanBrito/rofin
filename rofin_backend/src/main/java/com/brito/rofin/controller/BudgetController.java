package com.brito.rofin.controller;

import com.brito.rofin.dto.BudgetRequest;
import com.brito.rofin.dto.ErrorResponse;
import com.brito.rofin.entity.Budget;
import com.brito.rofin.security.CustomUserDetails;
import com.brito.rofin.service.BudgetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/budget")
@RequiredArgsConstructor
public class BudgetController {

  private final BudgetService budgetService;

  @PostMapping
  public ResponseEntity<?> saveBudget(@Valid @RequestBody BudgetRequest request,
      @AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      Budget budget = budgetService.saveBudget(
          request.getValue(),
          request.getType(),
          request.getDate(),
          request.getComment(),
          request.getPaymentMode_id(),
          request.getCategory_id(),
          request.getSubcategory_id(),
          userDetails.getEmail());
      return ResponseEntity.ok(budget);
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }

  @GetMapping
  public ResponseEntity<?> getAllBudgets(@AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      List<Budget> budgets = budgetService.getAllBudgets(userDetails.getEmail());
      return ResponseEntity.ok(budgets);
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteBudget(@PathVariable Long id,
      @AuthenticationPrincipal CustomUserDetails userDetails) {
    try {
      budgetService.deleteBudget(id, userDetails.getEmail());
      return ResponseEntity.noContent().build();
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }
}
