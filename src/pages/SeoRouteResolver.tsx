import { useParams } from 'react-router-dom';
import { SEO_LANDING_PAGES } from '../data/seoLandingPages';
import SeoLandingPage from './SeoLandingPage';
import NotFoundPage from './NotFoundPage';

export default function SeoRouteResolver() {
  const { seoSlug } = useParams<{ seoSlug: string }>();
  const key = (seoSlug ?? '').toLowerCase();
  const page = key ? SEO_LANDING_PAGES[key] : undefined;

  if (!page) {
    return <NotFoundPage />;
  }

  return <SeoLandingPage page={page} />;
}
