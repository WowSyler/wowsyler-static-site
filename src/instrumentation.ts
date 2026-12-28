import { readMailConfig } from '@/lib/mail-gateway';

/** Runs once when the server starts: says in the log what the missing settings switch off. */
export function register() {
  const { problems } = readMailConfig();
  if (problems.length > 0) {
    console.warn(`[startup] email is DISABLED, contact form messages are not delivered; missing or invalid: ${problems.join(', ')}`);
  }
}
