/** Ordre d'affichage des laboratoires dans le header et le catalogue */
const LAB_ORDER_KEYS = [
  'fortress',
  'hightop',
  'liofilchem',
  'liofil',
  'consommable',
  'consumable',
  'bioline',
] as const;

export function getLabSortIndex(slug?: string | null, nom?: string | null): number {
  const key = `${slug ?? ''} ${nom ?? ''}`.toLowerCase();
  const idx = LAB_ORDER_KEYS.findIndex((token) => key.includes(token));
  return idx === -1 ? LAB_ORDER_KEYS.length : idx;
}

export function sortLaboratories<T extends { slug?: string | null; nom?: string | null }>(
  labs: T[]
): T[] {
  return [...labs].sort(
    (a, b) => getLabSortIndex(a.slug, a.nom) - getLabSortIndex(b.slug, b.nom)
  );
}

type ProductWithLab = {
  laboratoire?: { slug?: string | null; nom?: string | null } | null;
  categorie?: { laboratoire?: { slug?: string | null; nom?: string | null } } | null;
};

export function getProductLabSortIndex(product: ProductWithLab): number {
  const lab = product.laboratoire ?? product.categorie?.laboratoire;
  return getLabSortIndex(lab?.slug, lab?.nom);
}

/** Ordre catalogue : Fortress → Hightop → Liofilchem → Consommables → Bioline */
export function sortProductsByLabOrder<T extends ProductWithLab>(products: T[]): T[] {
  return [...products].sort(
    (a, b) => getProductLabSortIndex(a) - getProductLabSortIndex(b)
  );
}
