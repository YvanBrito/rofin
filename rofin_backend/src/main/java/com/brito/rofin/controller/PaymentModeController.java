package com.brito.rofin.controller;

import com.brito.rofin.dto.ErrorResponse;
import com.brito.rofin.entity.PaymentMode;
import com.brito.rofin.service.PaymentModeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/paymentmode")
@RequiredArgsConstructor
public class PaymentModeController {

  private final PaymentModeService paymentModeService;

  @GetMapping
  public ResponseEntity<?> getAllPaymentModes() {
    try {
      List<PaymentMode> paymentModes = paymentModeService.getAllPaymentModes();
      return ResponseEntity.ok(paymentModes);
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }
}
