package com.brito.rofin.service;

import com.brito.rofin.dto.LoginRequest;
import com.brito.rofin.entity.ERole;
import com.brito.rofin.entity.Role;
import com.brito.rofin.entity.User;
import com.brito.rofin.repository.RoleRepository;
import com.brito.rofin.repository.UserRepository;
import com.brito.rofin.security.CustomUserDetails;
import com.brito.rofin.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class UserService {

  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final PasswordEncoder passwordEncoder;
  private final AuthenticationManager authenticationManager;
  private final JwtTokenProvider jwtTokenProvider;

  @Transactional(readOnly = true)
  public String authenticate(LoginRequest loginRequest) throws Exception {
    userRepository.findByEmail(loginRequest.getEmail())
        .orElseThrow(() -> new Exception("Usuário não encontrado"));

    Authentication authentication = authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(
            loginRequest.getEmail(),
            loginRequest.getPassword()));

    SecurityContextHolder.getContext().setAuthentication(authentication);
    return jwtTokenProvider.generateToken((CustomUserDetails) authentication.getPrincipal());
  }

  @Transactional
  public void registerUser(String name, String email, String password, String roleStr) throws Exception {
    if (userRepository.existsByEmail(email)) {
      throw new Exception("Email já cadastrado");
    }

    String roleName = "admin".equalsIgnoreCase(roleStr) ? ERole.ROLE_ADMIN.toString() : ERole.ROLE_USER.toString();

    Role role = roleRepository.findByName(roleName)
        .orElseThrow(() -> new Exception("Role não encontrada"));

    User user = new User();
    user.setUsername(name);
    user.setEmail(email);
    user.setPassword(passwordEncoder.encode(password));
    user.setRoles(Set.of(role));
    user.setBudgets(new ArrayList<>());
    user.setCategories(new ArrayList<>());

    userRepository.save(user);
  }
}
