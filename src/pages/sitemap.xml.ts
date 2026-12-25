import { languages, slugs, path } from "../data";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      languages
        .flatMap((_, l) =>
          slugs.map(
            (_, i) => "<url><loc>" + new URL(path(l, i), site) + "</loc></url>",
          ),
        )
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
