
import { useEffect, useState } from "react";
import axios from "axios";
import EventCard, { type EventItem } from "./EventCard";
import "./App.css";
import ImageCarousel from "./ImageCarousel";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
});

function Calendar() {
    const [events, setEvents] = useState<EventItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Events");

    useEffect(() => {
        api.get("/events/public")
            .then(res => setEvents(res.data.data ?? res.data))
            .catch(err => {
                console.error(err);
                setError("Unable to load events.");
            })
            .finally(() => setLoading(false));
    }, []);

    const categories = [
        "All Events",
        ...Array.from(
            new Set(
                events
                    .map(event => event.category)
                    .filter((c): c is string => Boolean(c))
            )
        ).sort()
    ];

    const filteredEvents = events.filter(event => {
        const matchesCategory =
            category === "All Events" ||
            event.category === category;

        const searchText = [
            event.title,
            event.description,
            event.location_name,
            event.address,
            event.category
        ].join(" ").toLowerCase();

        return matchesCategory &&
            searchText.includes(search.trim().toLowerCase());
    }).sort((a, b) =>
        new Date(a.start_datetime).getTime() -
        new Date(b.start_datetime).getTime()
    );

    return (
        <main className="page">

            <header className="header">
                <div style={{color: "#D2492C",display: "flex", alignItems: "center", gap: "2px", cursor: "pointer"}}>
                    <img
                        src="/airhorn.events.png"
                        alt="Logo"
                        style={{
                            height: "40px",
                            width: "auto",
                            objectFit: "contain"
                        }}
                    />
                    <strong style={{marginLeft: "2px", fontSize: "24px"}}><b
                        style={{color: "black"}}>Airhorn</b>.events</strong>
                </div>
                <span className="header-label">
                    Discover Local Events
                </span>
                <a
                    className="promote-link"
                    href="https://app.airhorn.events"
                >
                    + Promote Your Events
                </a>
            </header>

            <div className="feed-layout">

                <aside className="feed-sidebar">
                    <ImageCarousel />
                </aside>

                <div className="feed-content">

                    <section className="hero">
                        <h1>Get out. Get local.</h1>

                        <p>
                            Discover what's happening around the Bay Area.
                        </p>

                        <input
                            type="search"
                            className="event-search"
                            placeholder="Search events, venues, cities..."
                            aria-label="Search events"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </section>

                    <div className="event-filters">
                        {categories.map(item => (
                            <button
                                type="button"
                                key={item}
                                className={
                                    category === item
                                        ? "filter-button active"
                                        : "filter-button"
                                }
                                onClick={() => setCategory(item)}
                                aria-pressed={category === item}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="section-heading">
                        <h2>Upcoming Events</h2>
                        {!loading && !error && (
                            <span>{filteredEvents.length} events</span>
                        )}
                    </div>

                    {loading ? (
                        <div className="status-message">
                            Loading events...
                        </div>
                    ) : error ? (
                        <div className="status-message">
                            {error}
                        </div>
                    ) : filteredEvents.length === 0 ? (
                        <div className="status-message">
                            No matching events found.
                        </div>
                    ) : (
                        <div className="event-grid">
                            {filteredEvents.map(event => (
                                <EventCard
                                    key={event.event_id}
                                    event={event}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </div>

            <footer className="page-footer">
                Powered by{" "}
                <a href="https://airhorn.events">
                    Airhorn.events
                </a>
                <p>Create once. Promote everywhere.</p>
            </footer>

        </main>
    );
}

export default Calendar;
