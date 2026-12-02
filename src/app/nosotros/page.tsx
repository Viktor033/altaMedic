import { permanentRedirect } from 'next/navigation';

/**
 * Preserves legacy `/nosotros` links by permanently redirecting to canonical `/empresa`.
 */
export default function NosotrosRedirectPage() {
  permanentRedirect('/empresa');
}
