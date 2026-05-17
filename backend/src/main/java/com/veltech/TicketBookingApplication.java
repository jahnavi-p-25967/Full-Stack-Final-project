package com.veltech;

import com.veltech.entity.Event;
import com.veltech.entity.User;
import com.veltech.repository.EventRepository;
import com.veltech.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.time.LocalTime;

@SpringBootApplication
public class TicketBookingApplication {

    public static void main(String[] args) {
        SpringApplication.run(TicketBookingApplication.class, args);
    }

    @Bean
    public CommandLineRunner initData(EventRepository eventRepository, UserRepository userRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                User admin = new User();
                admin.setUsername("Admin");
                admin.setEmail("admin@dept.com");
                admin.setPassword("admin123");
                admin.setRole("ADMIN");
                userRepository.save(admin);

                User user = new User();
                user.setUsername("Test User");
                user.setEmail("user@dept.com");
                user.setPassword("user123");
                user.setRole("USER");
                userRepository.save(user);
            }
            if (eventRepository.count() == 0) {
                eventRepository.save(createEvent("Technical Fest 2026", "Computer Science", java.time.LocalDateTime.of(2026, 5, 10, 10, 0), "Main Auditorium", 200.0, 100));
                eventRepository.save(createEvent("AI Workshop", "Information Technology", java.time.LocalDateTime.of(2026, 6, 15, 9, 30), "Lab 101", 150.0, 50));
                eventRepository.save(createEvent("Robotics Seminar", "Mechanical Engineering", java.time.LocalDateTime.of(2026, 7, 5, 11, 0), "Seminar Hall A", 100.0, 75));
                eventRepository.save(createEvent("Annual Cultural Fest", "Arts & Culture", java.time.LocalDateTime.of(2026, 8, 20, 17, 0), "Open Grounds", 500.0, 500));
                eventRepository.save(createEvent("Business Hackathon", "Management", java.time.LocalDateTime.of(2026, 9, 12, 8, 0), "Block C Auditorium", 300.0, 120));
                eventRepository.save(createEvent("IoT Exhibition", "Electronics", java.time.LocalDateTime.of(2026, 10, 8, 10, 0), "Exhibition Center", 150.0, 200));
                eventRepository.save(createEvent("Guest Lecture on Cybersecurity", "Computer Science", java.time.LocalDateTime.of(2026, 11, 2, 14, 0), "Virtual/Hall B", 50.0, 150));
                eventRepository.save(createEvent("Alumni Meet 2026", "Administration", java.time.LocalDateTime.of(2026, 12, 15, 18, 0), "University Lawn", 1000.0, 300));
                System.out.println("Default 8 Events Inserted!");
            }
        };
    }

    private static Event createEvent(String name, String dept, java.time.LocalDateTime dt, String venue, Double price, Integer tickets) {
        Event e = new Event();
        e.setName(name);
        e.setDepartment(dept);
        e.setDateTime(dt);
        e.setVenue(venue);
        e.setPrice(price);
        e.setAvailableTickets(tickets);
        return e;
    }
}
