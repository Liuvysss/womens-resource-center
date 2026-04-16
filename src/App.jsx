import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './layouts/SiteLayout';
import { SiteProvider } from './context/SiteContext';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SecondaryPage } from './pages/SecondaryPage';

export default function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<Navigate replace to="/" />} />
            <Route path="/pages/get-help.html" element={<SecondaryPage routeId="getHelp" />} />
            <Route path="/pages/heal.html" element={<SecondaryPage routeId="heal" />} />
            <Route path="/pages/about.html" element={<SecondaryPage routeId="about" />} />
            <Route path="/pages/donate.html" element={<SecondaryPage routeId="donate" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SiteProvider>
  );
}
