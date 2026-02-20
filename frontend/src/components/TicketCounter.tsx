import { useState } from "react";

interface TicketCounterProps {
  eventTitle: string;
  maxTickets: number;
}

export default function TicketCounter({ eventTitle, maxTickets }: TicketCounterProps) {
  const [count, setCount] = useState(0);

  const decrease = () => {
    if (count > 0) setCount(count - 1);
  };

  const increase = () => {
    if (count < maxTickets) setCount(count + 1);
  };

  return (
    <div style={{ marginTop: "2rem", padding: "1rem", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h3>Ticket Counter</h3>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button onClick={decrease}>-</button>
        <span>{count}</span>
        <button onClick={increase}>+</button>
      </div>

      {count > 0 && (
        <p>
          {count} ticket{count > 1 ? "s" : ""} selected for {eventTitle}.
        </p>
      )}
    </div>
  );
}
