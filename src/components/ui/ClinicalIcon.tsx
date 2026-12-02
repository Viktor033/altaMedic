import {
  Activity,
  Armchair,
  Award,
  Baby,
  Bed,
  BriefcaseMedical,
  ClipboardCheck,
  FileCheck2,
  HeartHandshake,
  Hospital,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Truck,
  Wrench,
  type LucideProps,
} from 'lucide-react';
import type { IconName } from '@/types/landing';

const ICON_MAP = {
  hospital: Hospital,
  stethoscope: Stethoscope,
  activity: Activity,
  'heart-handshake': HeartHandshake,
  bed: Bed,
  armchair: Armchair,
  baby: Baby,
  'briefcase-medical': BriefcaseMedical,
  sliders: SlidersHorizontal,
  'clipboard-check': ClipboardCheck,
  truck: Truck,
  wrench: Wrench,
  'shield-check': ShieldCheck,
  award: Award,
  layers: Layers,
  'file-check': FileCheck2,
} as const;

interface ClinicalIconProps extends LucideProps {
  name: IconName;
}

export function ClinicalIcon({ name, ...props }: ClinicalIconProps) {
  const IconComponent = ICON_MAP[name];
  return <IconComponent aria-hidden="true" {...props} />;
}
