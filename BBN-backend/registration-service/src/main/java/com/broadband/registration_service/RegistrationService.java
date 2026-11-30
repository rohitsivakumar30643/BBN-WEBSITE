package com.broadband.registration_service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

@Service
public class RegistrationService {

    private final RegistrationRepository repository;
    private final RestClient restClient;

    public RegistrationService(RegistrationRepository repository) {
        this.repository = repository;
        this.restClient = RestClient.create();
    }

    public Registration register(String username, Long eventId) {

        if (eventId == null) {
            throw new IllegalArgumentException("Event ID is required");
        }

        try {
            restClient.get()
                .uri("http://localhost:8083/api/events/{id}", eventId)
                .retrieve()
                .toBodilessEntity();
        } catch (RestClientException e) {
            throw new IllegalArgumentException(
                "Event not found or Event Service unavailable");
        }

        if (repository.existsByUsernameAndEventId(username, eventId)) {
            throw new IllegalArgumentException(
                "You are already registered for this event");
        }

        Registration registration = new Registration();
        registration.setUsername(username);
        registration.setEventId(eventId);

        return repository.save(registration);
    }

    public List<Registration> getMyRegistrations(String username) {
        return repository.findByUsername(username);
    }

    public List<Registration> getAllRegistrations() {
        return repository.findAll();
    }

    public boolean cancelRegistration(Long id, String username,
                                      boolean isAdmin) {

        Registration registration = repository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException("Registration not found"));

        if (!isAdmin && !registration.getUsername().equals(username)) {
            throw new SecurityException(
                "You cannot cancel another user's registration");
        }

        repository.delete(registration);
        return true;
    }
}
