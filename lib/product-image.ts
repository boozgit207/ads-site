export type ProductImageSource = {
  image_principale_url?: string | null;
  images?: Array<{ url: string; is_primary?: boolean; ordre?: number }> | null;
};

/** URL d'affichage : colonne principale ou première image produit_images */
export function resolveProductImageUrl(product: ProductImageSource): string | null {
  if (product.image_principale_url?.trim()) {
    return product.image_principale_url.trim();
  }
  const imgs = product.images;
  if (!imgs?.length) return null;
  const sorted = [...imgs].sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0));
  const primary = sorted.find((i) => i.is_primary) ?? sorted[0];
  return primary?.url?.trim() || null;
}

export function hasProductImage(product: ProductImageSource): boolean {
  return !!resolveProductImageUrl(product);
}

/** Galerie détail produit — même logique que les cards */
export function getProductGalleryUrls(product: ProductImageSource): string[] {
  const fromGallery = (product.images ?? [])
    .slice()
    .sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0))
    .map((i) => i.url?.trim())
    .filter((url): url is string => !!url);

  const resolved = resolveProductImageUrl(product);
  if (fromGallery.length > 0) {
    if (resolved && !fromGallery.includes(resolved)) {
      return [resolved, ...fromGallery];
    }
    return fromGallery;
  }
  return resolved ? [resolved] : [];
}

/** Produits avec image en premier (catalogue) */
export function sortProductsByImageFirst<T extends ProductImageSource>(products: T[]): T[] {
  return [...products].sort((a, b) => {
    const aHas = hasProductImage(a);
    const bHas = hasProductImage(b);
    if (aHas === bHas) return 0;
    return aHas ? -1 : 1;
  });
}
