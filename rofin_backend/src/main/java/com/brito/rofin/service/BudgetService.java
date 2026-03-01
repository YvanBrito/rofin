package com.brito.rofin.service;

import com.brito.rofin.entity.*;
import com.brito.rofin.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BudgetService {

  private final BudgetRepository budgetRepository;
  private final UserRepository userRepository;
  private final CategoryRepository categoryRepository;
  private final SubcategoryRepository subcategoryRepository;
  private final PaymentModeRepository paymentModeRepository;

  @Transactional
  public Budget saveBudget(BigDecimal value, String type, String date, String comment,
      Long paymentmode_id, Long category_id, Long subcategory_id, String email) throws Exception {
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Category category = categoryRepository.findById(category_id)
        .orElseThrow(() -> new Exception("Categoria não encontrada"));

    Subcategory subcategory = subcategoryRepository.findById(subcategory_id)
        .orElseThrow(() -> new Exception("Subcategoria não encontrada"));

    PaymentMode paymentMode = paymentModeRepository.findById(paymentmode_id)
        .orElseThrow(() -> new Exception("Modo de pagamento não encontrada"));

    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS");
    LocalDateTime localDateTime = LocalDateTime.parse(date.replace("Z", ""), formatter);

    Budget budget = new Budget();
    budget.setValue(value);
    budget.setType(BudgetType.valueOf(type));
    budget.setComment(comment);
    budget.setDate(localDateTime);
    budget.setUser(user);
    budget.setCategory(category);
    budget.setSubcategory(subcategory);
    budget.setPaymentMode(paymentMode);

    return budgetRepository.save(budget);
  }

  @Transactional(readOnly = true)
  public List<Budget> getAllBudgets(String email) throws Exception {
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    return budgetRepository.findByUserId(user.getId());
  }

  @Transactional
  public void deleteBudget(Long id, String email) throws Exception {
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Budget budget = budgetRepository.findById(id)
        .orElseThrow(() -> new Exception("Budget não encontrado"));

    if (!budget.getUser().getId().equals(user.getId())) {
      throw new Exception("Budget não pertence ao usuário");
    }

    budgetRepository.deleteById(id);
  }
}