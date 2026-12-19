import express from "express";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3000;
const API_BASE_URL = process.env.API_BASE_URL;
const SITE_URL = "https://calendar.airhorn.events";

const distPath = path.join(__dirname, "dist");

const indexHtml = fs.readFileSync(
    path.join(distPath, "index.html"),
    "utf8"
);

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

app.get("/event/:eventId", async (req, res) => {
    const { eventId } = req.params;

    try {
        const response = await fetch(
            `${API_BASE_URL}/events/public/${encodeURIComponent(eventId)}`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!response.ok) {
            return res.status(response.status === 404 ? 404 : 502)
                .send(indexHtml);
        }

        const result = await response.json();
        const event = result.data ?? result;

        const title = escapeHtml(event.title);
        const description = escapeHtml(
            (event.description ?? "")
                .replace(/\s+/g, " ")
                .trim()
        );
        const image = escapeHtml(event.image);
        const url = escapeHtml(
            `${SITE_URL}/event/${eventId}`
        );

        const metadata = `
            <meta property="og:title" content="${title}" />
            <meta property="og:description" content="${description}" />
            <meta property="og:image" content="${image}" />
            <meta property="og:url" content="${url}" />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Airhorn.events" />
            <meta name="twitter:card" content="summary_large_image" />
        `;

        const html = indexHtml
            .replace(
                "<!-- EVENT_METADATA -->",
                () => metadata
            )
            .replace(
                "<title>Calendar - Airhorn.events</title>",
                () => `<title>${title} - Airhorn.events</title>`
            );

        res.type("html").send(html);

    } catch (error) {
        console.error("Metadata generation failed:", error);
        res.status(502).type("html").send(indexHtml);
    }
});

app.use(express.static(distPath));

// React Router fallback
app.use((req, res) => {
    res.type("html").send(indexHtml);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Airhorn Calendar running on port ${PORT}`);
});
