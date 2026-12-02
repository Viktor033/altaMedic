import { HeroSection } from './HeroSection';
import { ProductCatalogSection } from './ProductCatalogSection';
import { SegmentsSection } from './SegmentsSection';
import { ServicesSection } from './ServicesSection';
import { TrustSecuritySection } from './TrustSecuritySection';
import { ReviewsSection } from './ReviewsSection';
import { CtaContactSection } from './CtaContactSection';

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <ProductCatalogSection compactOnHome quoteMode="prefill-inline" />
      <SegmentsSection />
      <ServicesSection />
      <TrustSecuritySection />
      <ReviewsSection />
      <CtaContactSection />
    </>
  );
}
