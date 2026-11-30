package com.broadband.auth_service;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RoleController {

    @GetMapping("/api/member/dashboard")
    public String memberDashboard() {
        return "Welcome to Member Dashboard";
    }

    @GetMapping("/api/team-lead/dashboard")
    public String teamLeadDashboard() {
        return "Welcome to Team Lead Dashboard";
    }

    @GetMapping("/api/vice-president/dashboard")
    public String vicePresidentDashboard() {
        return "Welcome to Vice President Dashboard";
    }

    @GetMapping("/api/president/dashboard")
    public String presidentDashboard() {
        return "Welcome to President Dashboard";
    }
}
