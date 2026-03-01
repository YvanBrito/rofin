package com.brito.rofin.controller;

import com.brito.rofin.dto.*;
import com.brito.rofin.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Validated
public class AuthController {

  private final UserService userService;

  @PostMapping("/register")
  public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest request) {
    try {
      if (request.getName() == null || request.getName().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Nome é obrigatório"));
      }

      if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Email é obrigatório"));
      }

      if (request.getPassword() == null || request.getPassword().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Senha é obrigatória"));
      }

      if (request.getRole() == null || request.getRole().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Role é obrigatória"));
      }

      userService.registerUser(request.getName(), request.getEmail(), request.getPassword(), request.getRole());
      return ResponseEntity.ok(new SuccessResponse("Usuário registrado com sucesso"));
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }

  @PostMapping("/login")
  public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
    try {
      if (loginRequest.getEmail() == null || loginRequest.getEmail().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Email é obrigatório"));
      }

      if (loginRequest.getPassword() == null || loginRequest.getPassword().trim().isEmpty()) {
        return ResponseEntity.badRequest().body(new ErrorResponse("Senha é obrigatória"));
      }

      String token = userService.authenticate(loginRequest);
      return ResponseEntity.ok(new JwtResponse(token, loginRequest.getEmail(), "user"));
    } catch (Exception e) {
      return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
    }
  }
}
