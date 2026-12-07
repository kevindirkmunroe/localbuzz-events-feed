import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import EventCard, {type EventItem} from "./EventCard.tsx";
import "./eventPage.css";

export default function EventPage() {

    const api = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL
    });

    const { eventId } = useParams();
    const [event, setEvent] = useState<EventItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        setLoading(true);
        setError(false);
        setEvent(null);

        api.get(`/events/public/${eventId}`)
            .then(({ data }) => setEvent(data.data))
            .catch(() => setError(true))
            .finally(() => setLoading(false));

    }, [eventId]);

    if (loading) return <div>Loading...</div>;
    if (error || !event) return <div className="event-page">Event unavailable.</div>;

    return (
        <div className="event-page">
            <Link to="/">← Explore More Bay Area Events</Link>

            <EventCard event={event} />
        </div>
    );
}
