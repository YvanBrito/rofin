package com.brito.rofin.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JwtResponse {
  private String token;
  private String type = "Bearer";
  private String email;
  private String username;

  public JwtResponse(String token, String email, String username) {
    this.token = token;
    this.email = email;
    this.username = username;
  }
}
