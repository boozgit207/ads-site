export type CatalogCategoryForHome = {
  id: string;
  nom: string;
  slug?: string;
  description?: string | null;
  image_url?: string | null;
  laboratoire?: { slug?: string; nom?: string } | null;
};

function excludeCategoryName(nom: string | null | undefined): boolean {
  if (!nom?.trim()) return true;
  const n = nom.trim().toLowerCase();
  return (
    n === 'autre' ||
    n === 'autres' ||
    n === 'other' ||
    n === 'others' ||
    n === 'divers' ||
    n === 'misc' ||
    n === 'non classé' ||
    n === 'uncategorized'
  );
}

/** Fortress → Hightop → Liofilchem → Consommables → Bioline ; autres exclus */
function labGroup(cat: CatalogCategoryForHome): number {
  const s = `${cat.laboratoire?.slug ?? ''} ${cat.laboratoire?.nom ?? ''}`.toLowerCase();
  if (s.includes('fortress')) return 0;
  if (s.includes('hightop')) return 1;
  if (s.includes('liofilchem') || s.includes('liofil')) return 2;
  if (s.includes('consommable') || s.includes('consumable')) return 3;
  if (s.includes('bioline')) return 4;
  return 99;
}

function normCategoryKey(nom: string | null | undefined): string {
  return (nom ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Jusqu'à 9 catégories uniques (pas deux fois la même discipline, ex. biochimie),
 * ordre laboratoire demandé.
 */
export function pickHomeCatalogCategories(categories: CatalogCategoryForHome[]): CatalogCategoryForHome[] {
  const eligible = categories.filter((c) => labGroup(c) < 99 && !excludeCategoryName(c.nom));
  eligible.sort((a, b) => {
    const g = labGroup(a) - labGroup(b);
    if (g !== 0) return g;
    return (a.nom || '').localeCompare(b.nom || '', 'fr', { sensitivity: 'base' });
  });

  const seen = new Set<string>();
  const out: CatalogCategoryForHome[] = [];
  for (const c of eligible) {
    const key = normCategoryKey(c.nom);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(c);
    if (out.length >= 9) break;
  }
  return out;
}
