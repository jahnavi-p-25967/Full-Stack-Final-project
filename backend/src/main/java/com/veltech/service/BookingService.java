package com.veltech.service;

import com.veltech.dto.BookingRequest;
import com.veltech.dto.BookingResponse;
import com.veltech.entity.Booking;
import com.veltech.entity.Event;
import com.veltech.repository.BookingRepository;
import com.veltech.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private com.veltech.repository.NotificationRepository notificationRepository;
    
    @Autowired
    private EventRepository eventRepository;

    @Transactional
    public BookingResponse createBooking(Long eventId, BookingRequest request) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        if (event.getAvailableTickets() < request.getTickets()) {
            throw new RuntimeException("Not enough tickets available");
        }

        event.setAvailableTickets(event.getAvailableTickets() - request.getTickets());
        eventRepository.save(event);

        Double totalAmount = event.getPrice() * request.getTickets();

        Booking booking = new Booking();
        booking.setUserId(request.getUserId());
        booking.setUserName(request.getName());
        booking.setEmail(request.getEmail());
        booking.setDepartment(request.getDepartment());
        booking.setTicketsBooked(request.getTickets());
        booking.setTotalAmount(totalAmount);
        booking.setEvent(event);

        bookingRepository.save(booking);

        // Create a notification for the user
        com.veltech.entity.Notification notification = new com.veltech.entity.Notification(
                request.getUserId(),
                "Your booking for " + request.getTickets() + " ticket(s) to '" + event.getName() + "' was successful! Total paid: ₹" + totalAmount
        );
        notificationRepository.save(notification);

        return new BookingResponse(
                booking.getUserName(),
                event.getName(),
                booking.getDepartment(),
                booking.getTicketsBooked(),
                totalAmount
        );
    }

    public java.util.List<Booking> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public java.util.List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}
