package com.veltech.controller;

import com.veltech.dto.BookingRequest;
import com.veltech.dto.BookingResponse;
import com.veltech.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/book")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping("/{eventId}")
    public BookingResponse createBooking(@PathVariable Long eventId, @Valid @RequestBody BookingRequest request) {
        return bookingService.createBooking(eventId, request);
    }
    @GetMapping("/user/{userId}")
    public java.util.List<com.veltech.entity.Booking> getUserBookings(@PathVariable Long userId) {
        return bookingService.getUserBookings(userId);
    }

    @GetMapping
    public java.util.List<com.veltech.entity.Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }
}
