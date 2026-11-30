package com.broadband.registration_service;

import jakarta.persistence.*;

@Entity
@Table(name = "registrations",
       uniqueConstraints = @UniqueConstraint(
           columnNames = {"username", "event_id"}))
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    @Column(name = "event_id", nullable = false)
    private Long eventId;

    public Registration() {
    }

    public Registration(String username, Long eventId) {
        this.username = username;
        this.eventId = eventId;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }
}
