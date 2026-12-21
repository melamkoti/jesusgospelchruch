import { useEffect, useState } from 'react';

/**
 * The current date, but only after the page has hydrated. Pages are pre-rendered
 * at build time, so anything that depends on "today" must render on the client
 * to avoid stale content and hydration mismatches.
 */
export default function useToday() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return now;
}
