import { useState, useEffect } from 'react';
import { storefrontApiRequest, PRODUCTS_QUERY, ShopifyProduct } from '@/lib/shopify';

export function useShopifyProducts(first = 50, query?: string) {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    storefrontApiRequest(PRODUCTS_QUERY, { first, query: query || null })
      .then((data) => {
        if (cancelled) return;
        const edges = data?.data?.products?.edges || [];
        setProducts(edges);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, [first, query]);

  return { products, loading, error };
}
