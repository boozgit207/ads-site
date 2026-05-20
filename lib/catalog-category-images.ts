const CATALOG_IMAGES_DIR = '/images/images catalogue';

/** Toutes les images disponibles dans public/images/images catalogue */
export const CATALOG_IMAGE_FILES = [
  'latex.jpg',
  'biochimie.jpg',
  'elisa.jpg',
  'hormones.jpg',
  'colorants.jpg',
  'consommable 1.jpg',
  'maladie infectueuse.jpg',
  'marqueur tumauraux.jpg',
  'serologie tdr 1.jpg',
] as const;

const CATEGORY_IMAGE_RULES: { pattern: RegExp; file: string }[] = [
  { pattern: /latex|agglut|crp|rpr|aso/i, file: 'latex.jpg' },
  { pattern: /biochim|calibr|biochemistry/i, file: 'biochimie.jpg' },
  { pattern: /elisa|enzym/i, file: 'elisa.jpg' },
  { pattern: /hormon/i, file: 'hormones.jpg' },
  { pattern: /colorant|coloration|colorim/i, file: 'colorants.jpg' },
  { pattern: /consommable|consumable|tube|pipet/i, file: 'consommable 1.jpg' },
  { pattern: /infect|virolog|parasit|malaria|hiv|covid|syph/i, file: 'maladie infectueuse.jpg' },
  { pattern: /tumeur|tumou?r|oncolog|marqueur tum|cancer/i, file: 'marqueur tumauraux.jpg' },
  { pattern: /serolog|tdr|rapide|immun|hepat|hepat/i, file: 'serologie tdr 1.jpg' },
  { pattern: /hemat|hémat|coagul/i, file: 'serologie tdr 1.jpg' },
  { pattern: /microbi|culture|milieu|antibiogram/i, file: 'colorants.jpg' },
];

/** Encode les segments de chemin (espaces dans le dossier / noms de fichiers). */
export function encodePublicPath(path: string): string {
  const segments = path.split('/').filter(Boolean);
  return '/' + segments.map((segment) => encodeURIComponent(segment)).join('/');
}

function normName(nom: string): string {
  return nom
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function getCatalogCategoryImagePath(categoryName: string): string | null {
  const n = normName(categoryName);
  if (!n) return null;
  for (const { pattern, file } of CATEGORY_IMAGE_RULES) {
    if (pattern.test(n)) {
      return encodePublicPath(`${CATALOG_IMAGES_DIR}/${file}`);
    }
  }
  return null;
}

/** Image catalogue par position dans le carrousel (secours si le nom ne correspond pas). */
export function getCatalogCategoryImageByIndex(index: number): string {
  const file = CATALOG_IMAGE_FILES[index % CATALOG_IMAGE_FILES.length];
  return encodePublicPath(`${CATALOG_IMAGES_DIR}/${file}`);
}

export function resolveHomeCategoryImage(categoryName: string, index: number): string {
  return getCatalogCategoryImagePath(categoryName) ?? getCatalogCategoryImageByIndex(index);
}
