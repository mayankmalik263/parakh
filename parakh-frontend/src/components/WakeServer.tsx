'use client';

import { useEffect } from 'react';
import { wakeServer } from '@/lib/api';

/** The free server sleeps after 15 quiet minutes and needs about a minute to start. Wake it on the
 *  first page a visitor opens, so it is ready by the time they send an idea. */
export default function WakeServer() {
  useEffect(() => { wakeServer(); }, []);
  return null;
}
