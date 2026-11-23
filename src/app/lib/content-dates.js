import { execFileSync } from "child_process";

// Real "last changed" dates for code-defined pages, for the sitemap's
// <lastmod>: the newest git commit that touched any of the page's source
// files. Read once per server process; returns undefined when git or the
// repository isn't available (the URL is then listed without a lastmod).

const cache = new Map();

export function lastCommitDate(paths) {
  const key = paths.join("|");
  if (cache.has(key)) return cache.get(key);
  let date;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], {
      cwd: process.cwd(),
      encoding: "utf8",
      timeout: 5000,
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    date = out ? new Date(out) : undefined;
  } catch {
    date = undefined;
  }
  cache.set(key, date);
  return date;
}

// The latest of several dates (ignores missing ones).
export function latest(...dates) {
  const valid = dates.flat().filter(Boolean).map((d) => new Date(d)).filter((d) => !Number.isNaN(d.getTime()));
  return valid.length ? new Date(Math.max(...valid.map((d) => d.getTime()))) : undefined;
}
