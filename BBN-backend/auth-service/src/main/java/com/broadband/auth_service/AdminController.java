package com.broadband.auth_service;

import java.util.Map;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private static final Set<String> ALLOWED_ROLES = Set.of(
            "MEMBER",
            "TEAM_LEAD",
            "VICE_PRESIDENT",
            "PRESIDENT",
            "WING",
            "ADMIN"
    );

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PutMapping("/users/{username}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity updateRole(
            @PathVariable String username,
            @RequestParam String role) {

        String normalizedRole = role == null ? "" : role.trim().toUpperCase();

        if (!ALLOWED_ROLES.contains(normalizedRole)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid role: " + role));
        }

        User user = userRepository
                .findByUsernameIgnoreCase(username.trim())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "User not found"));
        }

        user.setRole(normalizedRole);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of(
                "message", "Role updated successfully",
                "username", user.getUsername(),
                "role", user.getRole()
        ));
    }
}