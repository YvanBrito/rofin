package com.brito.rofin.service;

import com.brito.rofin.entity.BudgetType;
import com.brito.rofin.entity.Category;
import com.brito.rofin.entity.User;
import com.brito.rofin.repository.CategoryRepository;
import com.brito.rofin.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

  private final CategoryRepository categoryRepository;
  private final UserRepository userRepository;

  @Transactional
  public Category save(String name, String type, String email) throws Exception {
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Category category = new Category();
    category.setUser(user);
    category.setName(name);
    category.setType(BudgetType.valueOf(type));
    category.setSubcategories(new ArrayList<>());

    return categoryRepository.save(category);
  }

  @Transactional(readOnly = true)
  public List<Category> getAllCategories(String email) throws Exception {
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    return categoryRepository.findByUserId(user.getId());
  }

  @Transactional
  public void deleteCategory(Long id, String userEmail) throws Exception {
    User user = userRepository.findByEmail(userEmail)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Category category = categoryRepository.findById(id)
        .orElseThrow(() -> new Exception("Categoria não encontrada"));

    if (!category.getUser().getId().equals(user.getId())) {
      throw new Exception("Categoria não pertence ao usuário");
    }

    categoryRepository.deleteById(id);
  }
}