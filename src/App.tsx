import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileActions from './components/MobileActions';
import { findRoute, crumbsFor } from './routes';

export default function App({ path }: { path: string }) {
  const route = findRoute(path);

  // In production the <head> is pre-rendered; this keeps the tab title right during `npm run dev`.
  useEffect(() => {
    if (document.title !== route.title) document.title = route.title;
  }, [route]);

  return (
    <div className="min-h-screen pb-[calc(3.5rem+env(safe-area-inset-bottom))] sm:pb-0">
      <Navbar path={route.path} />
      <main id="main" data-route={route.path}>{route.render(crumbsFor(route))}</main>
      <Footer />
      <MobileActions />
    </div>
  );
}
