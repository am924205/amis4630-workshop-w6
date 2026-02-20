import { useEffect, useState } from "react";
import EventList from "./components/EventList";
import type { Event } from "./data/events";

function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <h1>Upcoming Events</h1>
      {loading ? <p>Loading events…</p> : <EventList events={events} />}
    </div>
  );
}

export default App;