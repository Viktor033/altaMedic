import { ReviewsSection } from './ReviewsSection';

/**
 * Alias wrapper preserving existing `/servicios` integration while sharing
 * a single source of truth via `ReviewsSection` + `OpinionCard`.
 */
export function CustomerOpinionsSection() {
  return (
    <ReviewsSection
      id="opiniones-servicios"
      eyebrow="Opiniones sobre Nuestros Servicios"
      title="Experiencias reales en diseños a medida, envíos y asistencia técnica"
      description="Instituciones y profesionales de todo el país califican la calidad de fabricación, el cumplimiento logístico y nuestro soporte técnico postventa."
    />
  );
}
