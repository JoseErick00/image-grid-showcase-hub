import { supabase } from "@/integrations/supabase/client";

export interface ProductCounts {
  like_count: number;
  share_count: number;
}

const EMPTY: ProductCounts = { like_count: 0, share_count: 0 };
const CHUNK_SIZE = 150;

type Waiter = { id: string; resolve: (counts: ProductCounts) => void };

let queue: Waiter[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

async function flush() {
  const batch = queue;
  queue = [];
  timer = null;

  const ids = Array.from(new Set(batch.map((w) => w.id)));
  const found = new Map<string, ProductCounts>();

  try {
    for (let i = 0; i < ids.length; i += CHUNK_SIZE) {
      const { data, error } = await supabase
        .from("product_likes")
        .select("product_id, like_count, share_count")
        .in("product_id", ids.slice(i, i + CHUNK_SIZE));
      if (error) throw error;
      (data ?? []).forEach((row) =>
        found.set(row.product_id, {
          like_count: row.like_count ?? 0,
          share_count: row.share_count ?? 0,
        }),
      );
    }
  } catch (error) {
    console.error("Error fetching product counts:", error);
  }

  batch.forEach((w) => w.resolve(found.get(w.id) ?? EMPTY));
}

/**
 * Like and share counters of one product. Every button on a page asks at the
 * same moment, so the requests are grouped into one query per page instead of
 * one query per product.
 */
export function getProductCounts(productId: string): Promise<ProductCounts> {
  return new Promise((resolve) => {
    queue.push({ id: productId, resolve });
    if (!timer) timer = setTimeout(flush, 25);
  });
}

type FavoriteWaiter = { id: string; resolve: (isFavorite: boolean) => void };

const favoriteQueues = new Map<string, FavoriteWaiter[]>();

async function flushFavorites(userId: string) {
  const batch = favoriteQueues.get(userId) ?? [];
  favoriteQueues.delete(userId);

  const ids = Array.from(new Set(batch.map((w) => w.id)));
  const found = new Set<string>();

  try {
    for (let i = 0; i < ids.length; i += CHUNK_SIZE) {
      const { data, error } = await supabase
        .from("user_favorites")
        .select("product_id")
        .eq("user_id", userId)
        .in("product_id", ids.slice(i, i + CHUNK_SIZE));
      if (error) throw error;
      (data ?? []).forEach((row) => found.add(row.product_id));
    }
  } catch (error) {
    console.error("Error checking favorites:", error);
  }

  batch.forEach((w) => w.resolve(found.has(w.id)));
}

/** Whether the signed-in person has this product saved, grouped into one query per page. */
export function isProductFavorite(userId: string, productId: string): Promise<boolean> {
  return new Promise((resolve) => {
    const queue = favoriteQueues.get(userId);
    if (queue) {
      queue.push({ id: productId, resolve });
    } else {
      favoriteQueues.set(userId, [{ id: productId, resolve }]);
      setTimeout(() => flushFavorites(userId), 25);
    }
  });
}
