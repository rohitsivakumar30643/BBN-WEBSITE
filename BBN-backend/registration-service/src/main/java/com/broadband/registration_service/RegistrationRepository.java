package com.broadband.registration_service;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface RegistrationRepository
        extends JpaRepository<Registration, Long> {

    boolean existsByUsernameAndEventId(String username, Long eventId);

    List<Registration> findByUsername(String username);
}