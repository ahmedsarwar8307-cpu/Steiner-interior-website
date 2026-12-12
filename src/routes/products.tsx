// NEW SEO CODE FOR PRODUCTS.TSX 

import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { ProductFilter } from "@/components/ProductFilter";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categories, products } from "@/data/products";
import { waMessages } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

type Search = { category?: string; sub?: string; q?: string };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
    ...(typeof search["sub"] === "string" ? { sub: search["sub"] } : {}),
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
  }),

  head: () => ({
    links: [
      {
        rel: "canonical",
        href: "https://www.steinerinterior.com/products",
      },
    ],
    meta: [
      {
        title: `Interior Products Catalogue in Rawalpindi & Islamabad | Flooring, Panels, Blinds & Artificial Grass — ${siteConfig.name}`,
      },
      {
        name: "description",
        content:
          "Explore wooden & SPC flooring, WPC/PU stone wall panels, Korean wallpapers, window blinds, 10mm–50mm artificial grass, carpet tiles, curtains & media walls in Rawalpindi & Islamabad.",
      },
      {
        property: "og:title",
        content: `Interior Products in Rawalpindi & Islamabad | ${siteConfig.name}`,
      },
      {
        property: "og:description",
        content:
          "Supply & professional installation of flooring, wall panels, blinds, artificial grass, carpets & custom media walls across Rawalpindi, Islamabad & Pakistan.",
      },
      {
        property: "og:url",
        content: "https://www.steinerinterior.com/products",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(search.q ?? "");

  const category = search.category ?? "all";
  const sub = search.sub ?? "all";

  const activeCategory = categories.find((c) => c.slug === category);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (category !== "all" && sub !== "all" && p.subcategory !== sub) return false;
      if (q) {
        const searchableText = [
          p.name,
          p.description,
          ...(p.features ?? []),
          ...(p.variations ?? []),
          ...(p.localApplications ?? []),
          ...Object.values(p.specifications ?? {}),
        ]
          .join(" ")
          .toLowerCase();
        if (!searchableText.includes(q)) return false;
      }
      return true;
    });
  }, [category, sub, query]);

  return (
    <>
      <PageHero
        eyebrow={activeCategory ? `Products / ${activeCategory.name}` : "Products"}
        title={
          activeCategory
            ? `${activeCategory.name} in Rawalpindi & Islamabad`
            : "The Showroom Catalogue"
        }
        description={
          activeCategory
            ? activeCategory.blurb
            : "Thirteen categories of interior finishes supplied and installed across Rawalpindi, Islamabad, and nationwide — filter by range or enquire directly on WhatsApp."
        }
      />

      <section className="py-16 md:py-24">
        <div className="container-lux">
          <ProductFilter
            category={category}
            subcategory={sub}
            query={query}
            onQuery={setQuery}
            onCategory={(slug) => navigate({ search: { category: slug, sub: "all", q: query } })}
            onSubcategory={(slug) => navigate({ search: { category, sub: slug, q: query } })}
          />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
                {activeCategory ? ` in ${activeCategory.name}` : ""}
              </p>
              <span className="hidden text-muted-foreground/40 sm:inline">•</span>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Shamsabad Showroom, Rawalpindi • Free Site Measurement in RWP & ISB
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/calculator"
                className="text-xs uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline"
              >
                Try our area calculator
              </Link>

              <WhatsAppButton
                size="sm"
                label={activeCategory ? `Enquire about ${activeCategory.name}` : "Enquire on WhatsApp"}
                message={
                  activeCategory ? waMessages.category(activeCategory.name) : waMessages.general
                }
              />
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 ? (
            <p className="py-20 text-center text-sm text-muted-foreground">
              No products match this filter. Try another category or search term.
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}





/*
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { ProductFilter } from "@/components/ProductFilter";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/data/products";
import { waMessages } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

type Search = { category?: string; sub?: string; q?: string };

export const Route = createFileRoute("/products")({
 // validateSearch: (search: Record<string, unknown>): Search => ({
   // category: typeof search["category"] === "string" ? search["category"] : "all",
   // sub: typeof search["sub"] === "string" ? search["sub"] : "all",
   // q: typeof search["q"] === "string" ? search["q"] : "",
 // }),

validateSearch: (search: Record<string, unknown>): Search => ({
  ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
  ...(typeof search["sub"] === "string" ? { sub: search["sub"] } : {}),
  ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
}),


  head: () => ({
    links: [
      {
        rel: "canonical",
        href: "https://www.steinerinterior.com/products",
      },
    ],
    meta: [
      { title: `Products — Flooring, Panels, Blinds & More | ${siteConfig.name}` },
      {
        name: "description",
        content: "Browse wooden, vinyl and SPC flooring, wall panels, wallpapers, blinds, artificial grass, carpets, carpet tiles, curtains and media walls."
      },
      { property: "og:title", content: `Product Catalogue | ${siteConfig.name}` },
      {
        property: "og:description",
        content: "A premium showroom catalogue of interior products, organised by category.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(search.q ?? "");

  const category = search.category ?? "all";
  const sub = search.sub ?? "all";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (category !== "all" && sub !== "all" && p.subcategory !== sub) return false;
      if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, sub, query]);

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="The Showroom Catalogue"
        description="Thirteen categories of interior products — filter by category and sub-range, then enquire directly on WhatsApp."
      />

      <section className="py-16 md:py-24">
        <div className="container-lux">
          <ProductFilter
            category={category}
            subcategory={sub}
            query={query}
            onQuery={setQuery}
            onCategory={(slug) => navigate({ search: { category: slug, sub: "all", q: query } })}
            onSubcategory={(slug) => navigate({ search: { category, sub: slug, q: query } })}
          />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
              {activeCategory ? ` in ${activeCategory.name}` : ""}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/calculator"
                className="text-xs uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline"
              >
                Try our area calculator
              </Link>

              <WhatsAppButton
                size="sm"
                label={activeCategory ? `Enquire about ${activeCategory.name}` : "Enquire on WhatsApp"}
                message={
                  activeCategory ? waMessages.category(activeCategory.name) : waMessages.general
                }
              />
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 ? (
            <p className="py-20 text-center text-sm text-muted-foreground">
              No products match this filter. Try another category or search term.
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
} */


