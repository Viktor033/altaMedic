import { HeroSection } from './HeroSection';
import { ProductCatalogSection } from './ProductCatalogSection';
import { SegmentsSection } from './SegmentsSection';
import { ServicesSection } from './ServicesSection';
import { TrustSecuritySection } from './TrustSecuritySection';
import { CtaContactSection } from './CtaContactSection';

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <ProductCatalogSection compactOnHome quoteMode="prefill-inline" />
      <SegmentsSection />
      <ServicesSection />
      <TrustSecuritySection />
      <CtaContactSection />
    </>
  );
}
