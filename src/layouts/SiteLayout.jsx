import { Outlet } from 'react-router-dom';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SkipLink } from '../components/SkipLink';
import { useScrollToTop } from '../hooks/useScrollToTop';

export function SiteLayout() {
  useScrollToTop();

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <EmergencyBanner />
      <Outlet />
      <SiteFooter />
    </>
  );
}
