import { useEffect, useState } from "react";
import axios from "axios";

export default function Events() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/events")
            .then(res => setEvents(res.data));
    }, []);

    return (
        <div>
            <h2>Events</h2>
            {events.map(e => (
                <div key={e.id}>
                    <h3>{e.title}</h3>
                    <button>Book</button>
                </div>
            ))}
        </div>
    );
}