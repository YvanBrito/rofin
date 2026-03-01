package com.brito.rofin.service;

import com.brito.rofin.entity.PaymentMode;
import com.brito.rofin.repository.PaymentModeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentModeService {

  private final PaymentModeRepository paymentModeRepository;

  @Transactional(readOnly = true)
  public List<PaymentMode> getAllPaymentModes() {
    return paymentModeRepository.findAll();
  }
}
