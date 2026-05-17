package com.veltech.dto;

public class BookingResponse {
    private String userName;
    private String eventName;
    private String department;
    private Integer ticketsBooked;
    private Double totalAmount;

    public BookingResponse() {}

    public BookingResponse(String userName, String eventName, String department, Integer ticketsBooked, Double totalAmount) {
        this.userName = userName;
        this.eventName = eventName;
        this.department = department;
        this.ticketsBooked = ticketsBooked;
        this.totalAmount = totalAmount;
    }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    public String getEventName() { return eventName; }
    public void setEventName(String eventName) { this.eventName = eventName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Integer getTicketsBooked() { return ticketsBooked; }
    public void setTicketsBooked(Integer ticketsBooked) { this.ticketsBooked = ticketsBooked; }
    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }
}
