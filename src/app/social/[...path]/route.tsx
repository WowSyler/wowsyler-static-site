import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITEMAP_ENTRIES } from '@/lib/routes';
import { clampDescription, getSocialImagePath } from '@/lib/seo';
import { BASE_URL } from '@/lib/site-config';
import { SOCIAL_CARDS } from '@/lib/social-cards';

/** Per-page share images, rendered once at build time. The fonts are bundled so the build needs no network. */
export const dynamic = 'force-static';
export const dynamicParams = false;

type Context = { params: Promise<{ path: string[] }> };

// Literal paths keep output file tracing limited to these three files.
const readAssets = () =>
  Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/Inter_400Regular.ttf')),
    readFile(join(process.cwd(), 'src/assets/fonts/Inter_700Bold.ttf')),
    readFile(join(process.cwd(), 'public/icon-192.png')),
  ]);

const toSegments = (pagePath: string) => getSocialImagePath(pagePath).split('/').slice(2);

export function generateStaticParams() {
  return SITEMAP_ENTRIES.map(({ url }) => {
    const pagePath = url.slice(BASE_URL.length);

    if (!SOCIAL_CARDS.has(pagePath)) {
      throw new Error(`Missing social card for ${pagePath}; add it to src/lib/social-cards.ts`);
    }

    return { path: toSegments(pagePath) };
  });
}

function getTitleSize(title: string) {
  if (title.length <= 24) return 84;
  if (title.length <= 48) return 66;
  return 54;
}

export async function GET(_request: Request, { params }: Context) {
  const { path } = await params;
  const card = SOCIAL_CARDS.get(`/${path.join('/').replace(/\.png$/, '')}/`);

  if (!card) {
    return new Response('Not found', { status: 404 });
  }

  const [regular, bold, logo] = await readAssets();

  return new ImageResponse(
    (
      <div
        lang={card.locale}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#0A2342',
          borderLeft: `20px solid ${card.color}`,
          color: '#ffffff',
          fontFamily: 'Inter',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#93C5FD' }}>{card.label}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: getTitleSize(card.title), fontWeight: 700, lineHeight: 1.12 }}>
            {card.title}
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 30, lineHeight: 1.4, color: '#CBD5E1' }}>
            {clampDescription(card.subtitle)}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by satori, not the browser */}
          <img
            src={`data:image/png;base64,${logo.toString('base64')}`}
            alt=""
            width={56}
            height={56}
            style={{ borderRadius: 12, marginRight: 20 }}
          />
          wowsyler.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: regular, weight: 400 },
        { name: 'Inter', data: bold, weight: 700 },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400' },
    },
  );
}
