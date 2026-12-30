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
