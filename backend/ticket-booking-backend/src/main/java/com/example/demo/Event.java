import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String eventName;
    private String departmentName;
    private LocalDate eventDate;
    private LocalTime eventTime;
    private String venue;
    private Double ticketPrice;
    private Integer availableTickets;

    public Event() {}

    public Event(String eventName, String departmentName, LocalDate eventDate,
                 LocalTime eventTime, String venue, Double ticketPrice,
                 Integer availableTickets) {
        this.eventName = eventName;
        this.departmentName = departmentName;
        this.eventDate = eventDate;
        this.eventTime = eventTime;
        this.venue = venue;
        this.ticketPrice = ticketPrice;
        this.availableTickets = availableTickets;
    }

    // getters & setters (same as yours)
}