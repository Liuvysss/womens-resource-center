import { useEffect } from 'react';
import { useSiteContext } from '../context/SiteContext';

export function usePageMeta(routeId) {
  const { notFound, routesById } = useSiteContext();
  const route = routesById[routeId];
  const title = route?.title ?? notFound.title;

  useEffect(() => {
    document.title = title;
  }, [title]);

  return route;
}
