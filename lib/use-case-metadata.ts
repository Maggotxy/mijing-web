import type { Metadata } from 'next';
import type { UseCase } from '@/lib/use-cases';

export function buildUseCaseMetadata(item: UseCase): Metadata {
  const path = `/use-cases/${item.slug}`;
  return {
    title: item.metaTitle,
    description: item.description,
    alternates: { canonical: path },
    openGraph: {
      title: item.metaTitle,
      description: item.description,
      type: 'website',
      url: path,
      images: [
        {
          url: '/images/og-image.png',
          width: 1200,
          height: 630,
          alt: `小觅法务 · ${item.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: item.metaTitle,
      description: item.description,
      images: ['/images/og-image.png'],
    },
  };
}
