import { NextResponse } from 'next/server';
import { BLOG_POSTS, type BlogTable } from '@/content/blog';
import { PRODUCT_CONTENT } from '@/content/products';
import { SERVICE_CONTENT, SERVICE_PROCESS } from '@/content/services';
import { BLOG_POST_KEYS, BLOG_POST_META } from '@/lib/blog';
import { BRAND_DISPLAY, BRAND_SHORT } from '@/lib/brand';
import { PROJECTS } from '@/lib/projects';
import { BASE_URL, getBlogPostHref, getProjectHref, getServiceHref } from '@/lib/routes';
import { SERVICE_KEYS } from '@/lib/services';
import { getProjectCopy, getTranslations } from '@/lib/translations';

export const dynamic = 'force-static';

const STATUS_LABEL = { live: 'live', dev: 'in development, not released', planned: 'planned, not released' } as const;

const faqLines = (faq: Array<{ q: string; a: string }>) => faq.flatMap(({ q, a }) => [`**${q}**`, '', a, '']);

const tableLines = ({ columns, rows }: BlogTable) =>
  [columns, columns.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`);

/** Full English text of the service, product and article pages; `/llms.txt` is the short index. */
export function GET() {
  const en = getTranslations('en');
  const body = [
    `# ${BRAND_SHORT}: full content`,
    '',
    `> ${BRAND_DISPLAY.en}. ${en.home.heroSubtitle}`,
    '',
    `Short index: ${BASE_URL}/llms.txt. Each entry links to its Turkish version.`,
    '',
    '# Services',
    '',
    ...SERVICE_KEYS.flatMap((key) => {
      const service = SERVICE_CONTENT[key].en;
      return [
        `## ${service.h1}`,
        '',
        `URL: ${BASE_URL}${getServiceHref('en', key)}`,
        `Turkish: ${BASE_URL}${getServiceHref('tr', key)}`,
        '',
        service.lead,
        '',
        ...service.body.flatMap((paragraph) => [paragraph, '']),
        ...service.sections.flatMap((section) => [
          `### ${section.heading}`,
          '',
          ...section.paragraphs.flatMap((paragraph) => [paragraph, '']),
        ]),
        '### Deliverables',
        '',
        ...service.deliverables.map((item) => `- ${item}`),
        '',
        '### Questions',
        '',
        ...faqLines(service.faq),
      ];
    }),
    '## Delivery process',
    '',
    ...SERVICE_PROCESS.en.map((step, index) => `${index + 1}. ${step.title}: ${step.text}`),
    '',
    '# Products',
    '',
    ...PROJECTS.flatMap((project) => {
      const copy = getProjectCopy(en, project.key);
      const content = PRODUCT_CONTENT[project.key].en;
      return [
        `## ${copy.title}: ${copy.tagline}`,
        '',
        `URL: ${BASE_URL}${getProjectHref('en', project.slug)}`,
        `Turkish: ${BASE_URL}${getProjectHref('tr', project.slug)}`,
        `Status: ${STATUS_LABEL[project.status]}`,
        `Technology: ${project.tech.join(', ')}`,
        '',
        copy.desc,
        '',
        copy.long,
        '',
        '### Features',
        '',
        ...content.features.map((item) => `- ${item.title}: ${item.text}`),
        '',
        '### Use cases',
        '',
        ...content.useCases.map((item) => `- ${item.title}: ${item.text}`),
        '',
        '### Questions',
        '',
        ...faqLines(content.faq),
        ...(content.note ? [`Note: ${content.note}`, ''] : []),
      ];
    }),
    '# Articles',
    '',
    ...BLOG_POST_KEYS.flatMap((key) => {
      const post = BLOG_POSTS[key].en;
      return [
        `## ${post.title}`,
        '',
        `URL: ${BASE_URL}${getBlogPostHref('en', key)}`,
        `Turkish: ${BASE_URL}${getBlogPostHref('tr', key)}`,
        `Published: ${BLOG_POST_META[key].published}`,
        '',
        post.intro,
        '',
        ...post.sections.flatMap((section) => [
          `### ${section.heading}`,
          '',
          ...section.paragraphs.flatMap((paragraph) => [paragraph, '']),
          ...(section.table ? [...tableLines(section.table), ''] : []),
        ]),
      ];
    }),
  ].join('\n');

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
