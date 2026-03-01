package com.brito.rofin.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class BudgetRequest {
  @Positive(message = "deve ser um valor maior que zero")
  @NotNull(message = "é obrigatório")
  BigDecimal value;
  @NotNull(message = "é obrigatório")
  String type;
  @NotNull(message = "é obrigatório")
  String comment;
  @NotNull(message = "é obrigatório")
  String date;
  @NotNull(message = "é obrigatório")
  @Positive(message = "deve ser maior que zero")
  Long category_id;
  @NotNull(message = "é obrigatório")
  @Positive(message = "deve ser maior que zero")
  Long subcategory_id;
  @NotNull(message = "é obrigatório")
  @Positive(message = "deve ser maior que zero")
  Long paymentMode_id;
}
