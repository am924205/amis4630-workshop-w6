import React from "react";
import { Event } from "../data/events";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "1rem",
        background: "white",
      }}
    >
      <h2>{event.title}</h2>

      <p>
        <strong>Date:</strong> {event.date}
      </p>

      <p>
        <strong>Location:</strong> {event.location}
      </p>

      <p>
        <strong>Description:</strong> {event.description}
      </p>

      <p>
        <strong>Available Tickets:</strong> {event.availableTickets}
      </p>

      <p>
        <strong>Price:</strong>{" "}
        {event.price === 0 ? "Free" : `$${event.price}`}
      </p>
    </div>
  );
}
