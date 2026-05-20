import { Package } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** Chemins des logos (public/images/image laboratoires) */
export const LAB_LOGOS = {
  fortress: '/images/image laboratoires/fortress-diagnostics-logo2020.png',
  bioline: '/images/image laboratoires/Bioline_diagnostics.png',
  hightop: '/images/image laboratoires/hightop.jpg',
  liofilchem: '/images/image laboratoires/logo-liofilchem.jpg',
} as const;

export type PartnerLabId = 'fortress' | 'bioline' | 'hightop' | 'liofilchem';

/** Marques distribuées (affichées sur l'accueil — pas les consommables) */
export const PARTNER_LABS: {
  id: PartnerLabId;
  slug: string;
  name: string;
  logo: string;
  descriptionFr: string;
  descriptionEn: string;
  badgeFr: string;
  badgeEn: string;
}[] = [
  {
    id: 'fortress',
    slug: 'fortress-diagnostics',
    name: 'Fortress Diagnostics',
    logo: LAB_LOGOS.fortress,
    descriptionFr:
      'Réactifs de sérologie, biochimie et hématologie. Référence européenne depuis plus de 30 ans au Royaume-Uni.',
    descriptionEn:
      'Serology, biochemistry and hematology reagents. European reference for over 30 years in the UK.',
    badgeFr: 'CE · ISO 13485',
    badgeEn: 'CE · ISO 13485',
  },
  {
    id: 'bioline',
    slug: 'bioline',
    name: 'Bioline',
    logo: LAB_LOGOS.bioline,
    descriptionFr:
      "Tests rapides de diagnostic terrain reconnus par l'OMS. Distribués dans 120 pays pour fiabilité prouvée.",
    descriptionEn:
      'Field rapid diagnostic tests recognized by WHO. Distributed in 120 countries.',
    badgeFr: 'OMS Préqualifié',
    badgeEn: 'WHO Prequalified',
  },
  {
    id: 'hightop',
    slug: 'hightop',
    name: 'Hightop',
    logo: LAB_LOGOS.hightop,
    descriptionFr:
      'Tests rapides pour maladies infectieuses, hormones et marqueurs cardiaques avec une précision analytique élevée.',
    descriptionEn:
      'Rapid tests for infectious diseases, hormones and cardiac markers with high analytical accuracy.',
    badgeFr: 'ISO 13485',
    badgeEn: 'ISO 13485',
  },
  {
    id: 'liofilchem',
    slug: 'liofilchem',
    name: 'Liofilchem',
    logo: LAB_LOGOS.liofilchem,
    descriptionFr:
      'Réactifs et milieux de culture pour microbiologie et antibiogrammes en laboratoire.',
    descriptionEn:
      'Reagents and culture media for microbiology and laboratory antibiograms.',
    badgeFr: 'CE · ISO 13485',
    badgeEn: 'CE · ISO 13485',
  },
];

/** Partenaires internationaux (slider décoratif) */
export const INTERNATIONAL_PARTNERS = [
  { name: 'Roche', abbr: 'R' },
  { name: 'Abbott', abbr: 'A' },
  { name: 'bioMérieux', abbr: 'bM' },
  { name: 'Beckman Coulter', abbr: 'BC' },
  { name: 'Siemens Healthineers', abbr: 'S' },
  { name: 'Fortress Diagnostics', abbr: 'F' },
  { name: 'Bioline', abbr: 'BL' },
  { name: 'Hightop', abbr: 'HT' },
] as const;

function matchKey(slug?: string | null, nom?: string | null): string {
  return `${slug || ''} ${nom || ''}`.toLowerCase();
}

/** Consommables = pas de logo fichier, afficher une icône */
export function isLabIconOnly(slug?: string | null, nom?: string | null): boolean {
  const key = matchKey(slug, nom);
  return key.includes('consommable') || key.includes('consumable');
}

export function getLabLogoPath(slug?: string | null, nom?: string | null): string | null {
  if (isLabIconOnly(slug, nom)) return null;
  const key = matchKey(slug, nom);
  if (key.includes('fortress')) return LAB_LOGOS.fortress;
  if (key.includes('bioline')) return LAB_LOGOS.bioline;
  if (key.includes('hightop')) return LAB_LOGOS.hightop;
  if (key.includes('liofilchem') || key.includes('liofil')) return LAB_LOGOS.liofilchem;
  return null;
}

export function resolvePartnerLab(slug?: string | null, nom?: string | null) {
  const key = matchKey(slug, nom);
  return (
    PARTNER_LABS.find(
      (l) => key.includes(l.id) || key.includes(l.slug.replace(/-/g, ' ')) || key.includes(l.slug)
    ) ?? null
  );
}

export const CONSUMABLES_ICON: LucideIcon = Package;
