package com.veltech.service;

import com.veltech.entity.Event;
import com.veltech.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {
    @Autowired
    private EventRepository eventRepository;

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public Event getEventById(Long id) {
        return eventRepository.findById(id).orElseThrow(() -> new RuntimeException("Event not found"));
    }

    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    public Event updateEvent(Long id, Event updatedEvent) {
        Event event = getEventById(id);
        event.setName(updatedEvent.getName());
        event.setDepartment(updatedEvent.getDepartment());
        event.setDateTime(updatedEvent.getDateTime());
        event.setVenue(updatedEvent.getVenue());
        event.setPrice(updatedEvent.getPrice());
        event.setAvailableTickets(updatedEvent.getAvailableTickets());
        return eventRepository.save(event);
    }
}
