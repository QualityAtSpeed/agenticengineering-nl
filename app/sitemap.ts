import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { trainings, isSearchable, type TrainingId } from '@/data/trainings';

const BASE = 'https://agenticengineering.nl';
const PATHS = ['', '/about', '/trainings', '/articles', '/contact', '/faq', '/impressum'];

export default function sitemap(): MetadataRoute.Sitemap {
  // Training detail pages are conversion pages — they belong in the sitemap too,
  // except cohorts (canonical to their evergreen page) and ended trainings.
  const trainingPaths = (Object.keys(trainings) as TrainingId[])
    .filter((id) => isSearchable(id))
    .map((id) => `/trainings/${id}`);
  // The sitemap is rendered once per build, so this is the moment of the deploy. Content
  // here changes through deploys (training data, copy); lastmod tells crawlers to fetch
  // the pages again after one instead of waiting for their own schedule.
  const lastModified = new Date();

  return [...PATHS, ...trainingPaths].flatMap((p) =>
    routing.locales.map((locale) => ({
      url: `${BASE}/${locale}${p}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1.0 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${BASE}/${l}${p}`])),
      },
    })),
  );
}
