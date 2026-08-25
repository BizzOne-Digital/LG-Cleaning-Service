import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Router as WouterRouter, Switch, useLocation } from 'wouter';
import type { ReactNode } from 'react';

import { ErrorBoundary } from '@/components/error-boundary';
import { IntroSplash } from '@/components/intro-splash';
import { ScrollToTop } from '@/components/scroll-to-top';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

import HomePage from '@/pages/home';
import ServicesPage from '@/pages/services';
import AboutPage from '@/pages/about';
import ServiceAreasPage from '@/pages/service-areas';
import TestimonialsPage from '@/pages/testimonials';
import ContactPage from '@/pages/contact';
import BookingPage from '@/pages/booking';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

/** Resets the boundary when navigating away from a crashed route. */
function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ScrollToTop />
          <IntroSplash />
          <div className="site-shell">
            <SiteHeader />
            <RoutedErrorBoundary>
              <Switch>
                <Route path="/" component={HomePage} />
                <Route path="/services" component={ServicesPage} />
                <Route path="/about" component={AboutPage} />
                <Route path="/service-areas" component={ServiceAreasPage} />
                <Route path="/testimonials" component={TestimonialsPage} />
                <Route path="/contact" component={ContactPage} />
                <Route path="/booking" component={BookingPage} />
                <Route component={NotFound} />
              </Switch>
            </RoutedErrorBoundary>
            <SiteFooter />
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
