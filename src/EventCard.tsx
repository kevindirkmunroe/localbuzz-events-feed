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

    function isEventToday(startDate: string): boolean {
        const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Los_Angeles",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        });

        return formatter.format(new Date(startDate)) ===
            formatter.format(new Date());
    }

    const permalink =
        `${window.location.origin}/event/${event.event_id}`;

    async function copyPermalink() {
        await navigator.clipboard.writeText(permalink);
    }

    return (
        <article className="event-card">
            {isEventToday(event.start_datetime) && (
                <span style={{padding:"8px", fontWeight: "bold", backgroundColor: "lightblue"}}>Today·{formatEventDate(event.start_datetime).split('·')[1]}&nbsp;👇🏻👇🏼👇🏿</span>
            )
            }
            <div className={"event-card-image"}>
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
                            Website ↗
                        </a>
                    )}
                    <div style={{display: "flex", flexDirection:"row", padding: "1px"}}>
                        <div title={"Copy Permalink"} onClick={copyPermalink}><img alt="copy-permalink" className="dim-on-hover" style={{width: "20px", height: "20px"}} src={"/icons8-copy-64.png"}/></div>
                        <a
                            href={permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img title={"Permalink"} alt="permalink" className="dim-on-hover" style={{width: "20px", height: "20px"}} src={"/icons8-link-64.png"}/>
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}
