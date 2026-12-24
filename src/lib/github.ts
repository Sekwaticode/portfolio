import { cacheLife } from "next/cache";
import type { ContributionDay } from "@/components/ui/contribution-skyline";

/**
 * Daily counts from the public calendar on a GitHub profile, or null when they
 * can't be read. The official API needs a token; this page doesn't, but its
 * markup isn't a stable API, so anything unexpected counts as a failure.
 */
export async function getContributions(username: string): Promise<ContributionDay[] | null> {
  "use cache";
  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    const days = parseCalendar(await res.text());
    cacheLife("hours");
    return days;
  } catch (error) {
    console.warn("Could not load GitHub contributions.", error);
    cacheLife("minutes"); // try again soon
    return null;
  }
}

function parseCalendar(html: string): ContributionDay[] {
  // Counts live in tooltips that point at each day's cell by id.
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) {
    const match = /^\s*(No|[\d,]+) contributions?\b/.exec(text);
    if (match) counts.set(id, match[1] === "No" ? 0 : Number(match[1].replaceAll(",", "")));
  }

  const days: ContributionDay[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)) {
    const date = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(cell)?.[1];
    const count = counts.get(/\bid="([^"]+)"/.exec(cell)?.[1] ?? "");
    if (!date || count === undefined) throw new Error("Unexpected GitHub calendar markup");
    days.push({ date, count });
  }
  if (days.length < 300) throw new Error(`Only ${days.length} days in GitHub calendar`);
  return days.sort((a, b) => a.date.localeCompare(b.date));
}
