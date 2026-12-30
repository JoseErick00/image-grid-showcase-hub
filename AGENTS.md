
- Page head tags go through `src/components/SEO.tsx` (or `BrasilPageSEO`), which take canonical, title and share-image rules from `src/lib/seo.ts`; `DefaultSEO` in `Layout` covers pages that declare none. Why: one tag set per page, on the right domain.
- Per-product counters and favorite state are read through `src/lib/productCounts.ts`, never one query per card. Why: category pages render 150+ products.
