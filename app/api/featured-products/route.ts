import { createClient } from '@supabase/supabase-js';
import { resolveProductImageUrl } from '@/lib/product-image';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    if (!supabaseUrl || !supabaseAnonKey) {
      return Response.json({ products: [] });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    const { data: products, error } = await supabase
      .from('produits')
      .select(`
        *,
        categorie:categories (nom, laboratoire:laboratoires(nom)),
        images:produit_images (url, ordre, is_primary)
      `)
      .eq('is_active', true)
      .gt('prix', 0)
      .order('is_featured', { ascending: false })
      .order('quantite_stock', { ascending: false })
      .limit(300);

    if (error) throw error;

    const mapped =
      products?.map((product) => {
        const image = resolveProductImageUrl({
          image_principale_url: product.image_principale_url,
          images: product.images,
        });
        return {
          id: product.id,
          nom: product.nom,
          nom_en: product.nom_en,
          name: product.nom,
          reference: product.reference,
          price: product.prix,
          quantity: 1,
          stock: product.quantite_stock,
          image,
          slug: product.slug || product.id,
          category: product.categorie?.nom,
          laboratory: product.categorie?.laboratoire?.nom,
        };
      }) || [];

    mapped.sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0));

    const top = mapped.filter((p) => p.price && p.price > 0 && p.image).slice(0, 8);
    const productIds = top.map((p) => p.id);

    const ratingsMap = new Map<string, { average: number; count: number }>();

    if (productIds.length > 0) {
      const { data: reviews, error: reviewsError } = await supabase
        .from('avis_produits')
        .select('produit_id, note')
        .in('produit_id', productIds);

      if (!reviewsError && reviews) {
        reviews.forEach((review) => {
          const productId = review.produit_id;
          if (!ratingsMap.has(productId)) {
            ratingsMap.set(productId, { average: 0, count: 0 });
          }
          const current = ratingsMap.get(productId)!;
          current.count++;
          current.average =
            (current.average * (current.count - 1) + review.note) / current.count;
        });
      }
    }

    const transformedProducts = top.map((p) => {
      const rating = ratingsMap.get(p.id) || { average: 0, count: 0 };
      return {
        ...p,
        averageRating: rating.average,
        reviewCount: rating.count,
      };
    });

    return Response.json(
      { products: transformedProducts },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Erreur lors de la récupération des produits vedettes:', error);
    return Response.json({ products: [] }, { status: 200 });
  }
}
