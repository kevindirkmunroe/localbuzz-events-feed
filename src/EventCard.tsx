import buildTrackingUrl from "./Tracking.ts";

export type EventItem = {
    event_id: string;
    title: string;
    description?: string;
    start_datetime: string;
    location_name?: string;
    address?: string;
    category?: string;
    price?: string;
    website?: string;
    image?: string;
    tracking_code?: number;
};

function formatEventDate(value?: string | null) {
    if (!value) return "Date TBD";

    const normalized = value.replace("T", " ").replace("Z", "");
    const [datePart, timePartRaw] = normalized.split(" ");

    if (!datePart || !timePartRaw) return value;

    const [year, month, day] = datePart.split("-");
    const [hour, minute = "00"] = timePartRaw.split(":");

    if (!year || !month || !day || !hour) return value;

    const hourNum = Number(hour);
    const ampm = hourNum >= 12 ? "PM" : "AM";
    const hour12 = hourNum % 12 || 12;

    return `${Number(month)}/${Number(day)}/${year} · ${hour12}:${minute} ${ampm}`;
}

export default function EventCard({ event }: { event: EventItem }) {

    const trackingUrl = event.tracking_code
        ? `${buildTrackingUrl(event.tracking_code)}`
        : event.website;

    return (
        <article className="event-card">

            <div className="event-card-image">
                {event.image ? (
                    <img
                        src={event.image}
                        alt={event.title}
                        loading="lazy"
                    />
                ) : (
                    <div className="event-card-placeholder">
                        {event.category || "Airhorn.events"}
                    </div>
                )}

                {event.category && (
                    <span className="event-card-category">
                        {event.category}
                    </span>
                )}
            </div>

            <div className="event-card-body">

                <div className="event-card-date">
                    {formatEventDate(event.start_datetime)}
                </div>

                <h2>{event.title}</h2>

                {event.location_name && (
                    <div className="event-card-venue">
                        {event.location_name}
                    </div>
                )}

                {event.address && (
                    <div className="event-card-address">
                        {event.address}
                    </div>
                )}

                {event.description && (
                    <p className="event-card-description">
                        {event.description}
                    </p>
                )}

                <div className="event-card-footer">
                    <strong>{event.price || "See details"}</strong>
                    {event.website && (
                        <a
                            href={trackingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Event Website &rarr;
                        </a>
                    )}
                </div>

            </div>
        </article>
    );
}
