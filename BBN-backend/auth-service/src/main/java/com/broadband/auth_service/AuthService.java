package com.broadband.auth_service;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository repository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public void register(RegisterRequest request) {

        if (repository.existsByUsernameIgnoreCase(request.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        if (repository.existsByEmailIgnoreCase(request.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        if (repository.existsByIdNo(request.getIdNo())) {
            throw new IllegalArgumentException("ID number already exists");
        }

        if (repository.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new IllegalArgumentException("Phone number already exists");
        }

        User user = new User();

        user.setFirstName(request.getFirstName().trim());
        user.setLastName(request.getLastName().trim());
        user.setUsername(request.getUsername().trim());
        user.setIdNo(request.getIdNo().trim());
        user.setEmail(request.getEmail().trim());
        user.setPhoneNumber(request.getPhoneNumber().trim());

        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Public registration must not allow users to choose their role.
        user.setRole("MEMBER");

        repository.save(user);
    }

    public Map<String, Object> login(String usernameOrEmail,
                                     String password) {

        User user = repository.findByUsernameIgnoreCase(usernameOrEmail)
            .or(() -> repository.findByEmailIgnoreCase(usernameOrEmail))
            .orElseThrow(() ->
                new IllegalArgumentException("Invalid username/email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new IllegalArgumentException(
                "Invalid username/email or password");
        }

        String token = jwtService.generateToken(
            user.getUsername(), user.getRole());

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("accessToken", token);
        response.put("username", user.getUsername());
        response.put("role", user.getRole());

        return response;
    }
}