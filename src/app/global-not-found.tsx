import './globals.css';
import NotFoundView from '@/components/NotFoundView';
import { NOT_FOUND_METADATA } from '@/lib/not-found-metadata';
import { DEFAULT_LOCALE } from '@/lib/routes';

export const metadata = NOT_FOUND_METADATA;

/** 404 for unmatched URLs. The app has several root layouts, so this page brings its own document and styles. */
export default function GlobalNotFound() {
  return (
    <html lang={DEFAULT_LOCALE}>
      <body>
        <NotFoundView />
      </body>
    </html>
  );
}
