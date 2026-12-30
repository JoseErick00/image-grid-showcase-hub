// Decides whether a recorded page view came from an automated crawler rather than a person.
// Rows are still stored; metrics exclude them at read time.
const BOT_PATTERN =
  /bot\b|bot\/|crawl|spider|slurp|headless|lighthouse|siteaudit|webindexer|lightpanda|facebookexternalhit|pingdom|gtmetrix|pagespeed|\(compatible;|; compatible;|Nexus 5X Build\/MMB29P/i;

export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false;
  return BOT_PATTERN.test(userAgent);
}
