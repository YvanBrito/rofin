package com.brito.rofin.repository;

import com.brito.rofin.entity.Subcategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubcategoryRepository extends JpaRepository<Subcategory, Long> {
  List<Subcategory> findByCategoryId(Long categoryId);
}
