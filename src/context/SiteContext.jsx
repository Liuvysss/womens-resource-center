import { createContext, useContext } from 'react';
import { siteContent } from '../data/siteContent';

const SiteContext = createContext(undefined);

const routesById = Object.fromEntries(siteContent.routes.map((route) => [route.id, route]));
const navigationLinks = siteContent.routes.filter((route) => route.showInNav);
const siteContextValue = {
  ...siteContent,
  navigationLinks,
  routesById,
};

export function SiteProvider({ children }) {
  return <SiteContext.Provider value={siteContextValue}>{children}</SiteContext.Provider>;
}

export function useSiteContext() {
  const context = useContext(SiteContext);

  if (!context) {
    throw new Error('useSiteContext must be used within a SiteProvider.');
  }

  return context;
}
