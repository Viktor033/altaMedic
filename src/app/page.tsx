import { LandingPage } from '@/components/sections';

/**
 * Root route (`/`) renders the full landing page synchronously on the server
 * to guarantee immediate meaningful HTML without SPA shell delay or redirect flicker.
 */
export default function RootHomePage() {
  return <LandingPage />;
}
