package com.brito.rofin.service;

import com.brito.rofin.entity.Category;
import com.brito.rofin.entity.Subcategory;
import com.brito.rofin.entity.User;
import com.brito.rofin.repository.CategoryRepository;
import com.brito.rofin.repository.SubcategoryRepository;
import com.brito.rofin.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SubcategoryService {

  private final SubcategoryRepository subcategoryRepository;
  private final CategoryRepository categoryRepository;
  private final UserRepository userRepository;

  @Transactional
  public Subcategory save(String name, Long categoryId, String email) throws Exception {
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Category category = categoryRepository.findById(categoryId)
        .orElseThrow(() -> new Exception("Categoria não encontrada"));

    if (!category.getUser().getId().equals(user.getId())) {
      throw new Exception("Categoria não pertence ao usuário");
    }

    Subcategory subcategory = new Subcategory();
    subcategory.setName(name);
    subcategory.setCategory(category);

    return subcategoryRepository.save(subcategory);
  }

  @Transactional
  public void deleteSubcategory(Long id, String userEmail) throws Exception {
    User user = userRepository.findByEmail(userEmail)
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Subcategory subcategory = subcategoryRepository.findById(id)
        .orElseThrow(() -> new Exception("Subcategoria não encontrada"));

    if (!subcategory.getCategory().getUser().getId().equals(user.getId())) {
      throw new Exception("Subcategoria não pertence ao usuário");
    }

    subcategoryRepository.deleteById(id);
  }
}
