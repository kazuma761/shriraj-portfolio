import { useEffect } from 'react';
import { site } from '@/content/site';

export function usePageTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} · ${site.name}` : `${site.name} · ${site.role}`;
  }, [page]);
}
