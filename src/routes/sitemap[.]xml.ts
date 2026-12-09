import { createFileRoute } from "@tanstack/react-router";
import { archiveKeys, latestClosedDate, latestOpenDate } from "#/game/engine";
import { absoluteUrl } from "#/lib/seo";

interface Entry {
	path: string;
	lastmod?: string;
	changefreq: "daily" | "weekly" | "monthly" | "never";
	priority: number;
}

function sitemap() {
	const today = latestOpenDate();
	const entries: Entry[] = [
		{ path: "/", lastmod: today, changefreq: "daily", priority: 1 },
		{ path: "/daily", lastmod: today, changefreq: "daily", priority: 0.9 },
		{ path: "/unlimited", changefreq: "monthly", priority: 0.7 },
		{ path: "/party", changefreq: "monthly", priority: 0.7 },
		{ path: "/how-to-play", changefreq: "monthly", priority: 0.8 },
		{ path: "/archive", lastmod: today, changefreq: "daily", priority: 0.6 },
		{ path: "/about", changefreq: "monthly", priority: 0.5 },
		{ path: "/contact", changefreq: "monthly", priority: 0.3 },
		{ path: "/support", changefreq: "monthly", priority: 0.3 },
		{ path: "/privacy", changefreq: "monthly", priority: 0.1 },
		{ path: "/terms", changefreq: "monthly", priority: 0.1 },
		// each finished night's answers page; the playable /archive/$date
		// shells stay out, since they're the same game on every date
		...archiveKeys(latestClosedDate()).map(
			(date): Entry => ({
				path: `/night/${date}`,
				changefreq: "weekly",
				priority: 0.5,
			}),
		),
	];
	const urls = entries.map(
		(e) =>
			`<url><loc>${absoluteUrl(e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}<changefreq>${e.changefreq}</changefreq><priority>${e.priority.toFixed(1)}</priority></url>`,
	);
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: () =>
				new Response(sitemap(), {
					headers: {
						"content-type": "application/xml; charset=utf-8",
						"cache-control": "public, max-age=3600",
					},
				}),
		},
	},
});
