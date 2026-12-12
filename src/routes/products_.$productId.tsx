// NEW SEO CODE FOR PRODUCT DETAIL PAGE  




import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, ChevronDown, MapPin, Ruler } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categoryName, getProduct, products, subcategoryName } from "@/data/products";
import { waMessages } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { AreaCalculator } from "@/components/AreaCalculator";
import { categoryToCalculatorTab } from "@/lib/calculator";
import { ProductImageCarousel } from "@/components/ProductImageCarousel";
import { ProductPdfs } from "@/components/ProductPdfs";
import { CarpetSeriesGrid } from "@/components/CarpetSeriesGrid";

export const Route = createFileRoute("/products_/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const canonicalUrl = `https://www.steinerinterior.com/products/${product.id}`;
    const pageTitle =
      product.seoTitle || `${product.name} in Rawalpindi & Islamabad | ${siteConfig.name}`;
    const pageDescription = product.metaDescription || product.description;

    return {
      links: [
        {
          rel: "canonical",
          href: canonicalUrl,
        },
      ],
      meta: [
        { title: pageTitle },
        { name: "description", content: pageDescription },
        { property: "og:type", content: "product" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: pageDescription },
      ],
    };
  },
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const catLabel = categoryName(product.category);
  const sub = subcategoryName(product.category, product.subcategory);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);
  const calcTab = categoryToCalculatorTab(product.category);
  const specEntries = Object.entries(product.specifications ?? {});
  const canonicalUrl = `https://www.steinerinterior.com/products/${product.id}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.metaDescription || product.description,
      sku: product.id,
      category: catLabel,
      brand: {
        "@type": "Brand",
        name: "Steiner Design Interior",
      },
      offers: {
        "@type": "Offer",
        url: canonicalUrl,
        priceCurrency: "PKR",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        areaServed: [
          { "@type": "City", name: "Rawalpindi" },
          { "@type": "City", name: "Islamabad" },
          { "@type": "Country", name: "Pakistan" },
        ],
        seller: {
          "@type": "HomeAndConstructionBusiness",
          name: "Steiner Design Interior",
          url: "https://www.steinerinterior.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Main Murree Road, Shamsabad",
            addressLocality: "Rawalpindi",
            addressRegion: "Punjab",
            addressCountry: "PK",
          },
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.steinerinterior.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: "https://www.steinerinterior.com/products",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: catLabel,
          item: `https://www.steinerinterior.com/products?category=${product.category}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: product.name,
          item: canonicalUrl,
        },
      ],
    },
    ...(product.faqs?.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: product.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHero eyebrow={catLabel} title={product.name} />

      <section className="py-16 md:py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-gold"
            >
              <ArrowLeft className="size-4" /> Back to products
            </Link>

            <nav aria-label="Breadcrumb" className="text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
              <Link to="/products" className="hover:text-gold">
                Products
              </Link>
              <span className="mx-2 opacity-50">/</span>
              <Link
                to="/products"
                search={{ category: product.category }}
                className="hover:text-gold"
              >
                {catLabel}
              </Link>
            </nav>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ProductImageCarousel
                images={product.images}
                fallback={product.image}
                alt={product.imageAlt || `${product.name} in Rawalpindi and Islamabad`}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="eyebrow">{catLabel}</p>
              {sub ? (
                <p className="mt-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {sub}
                </p>
              ) : null}
              <h2 className="mt-4 text-4xl md:text-5xl">{product.name}</h2>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <h3 className="mt-10 text-xs uppercase tracking-[0.24em] text-foreground">Features</h3>
              <ul className="mt-4 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" /> {f}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-xs uppercase tracking-[0.24em] text-foreground">
                Available Variations
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.variations.map((v) => (
                  <span
                    key={v}
                    className="rounded-full border border-border bg-secondary px-4 py-2 text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {v}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <WhatsAppButton
                  size="lg"
                  label="Ask About This Product"
                  message={waMessages.product(product.name)}
                />
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Request a quote</Link>
                </Button>
              </div>

              <div className="mt-8 grid gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span>Showroom: Main Murree Road, Shamsabad, Rawalpindi</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ruler className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span>Free site measurement & installation in RWP & ISB</span>
                </div>
              </div>
            </Reveal>
          </div>

          {product.pdfs?.length ? <ProductPdfs pdfs={product.pdfs} /> : null}
          {product.seriesGroup ? <CarpetSeriesGrid /> : null}

          {specEntries.length || product.localApplications?.length ? (
            <div className="mt-20 grid gap-12 border-t border-border pt-16 lg:grid-cols-2">
              {specEntries.length ? (
                <div>
                  <p className="eyebrow">Technical Details</p>
                  <h2 className="mt-2 text-2xl md:text-3xl">Specifications</h2>
                  <div className="mt-6 overflow-hidden rounded-lg border border-border">
                    <table className="w-full text-left text-sm">
                      <tbody className="divide-y divide-border">
                        {specEntries.map(([label, value]) => (
                          <tr key={label} className="align-top">
                            <th className="w-2/5 bg-secondary/50 px-4 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-foreground">
                              {label}
                            </th>
                            <td className="px-4 py-3.5 text-muted-foreground">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {product.localApplications?.length ? (
                <div>
                  <p className="eyebrow">Twin Cities Projects</p>
                  <h2 className="mt-2 text-2xl md:text-3xl">
                    Where We Install {product.name} in RWP & ISB
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Supplied and fitted by our in-house installation team across Rawalpindi,
                    Islamabad, and surrounding housing societies:
                  </p>
                  <ul className="mt-6 space-y-3">
                    {product.localApplications.map((app) => (
                      <li key={app} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}

          {calcTab ? (
            <div className="mt-20 border-t border-border pt-16">
              <h2 className="text-3xl">How Much Do You Need?</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Estimate the quantity for your space before you order.
              </p>
              <div className="mt-8">
                <AreaCalculator defaultTab={calcTab} />
              </div>
            </div>
          ) : null}

          {product.faqs?.length ? (
            <div className="mt-20 border-t border-border pt-16">
              <p className="eyebrow">Common Questions</p>
              <h2 className="mt-2 text-2xl md:text-3xl">
                {product.name} — Rawalpindi & Islamabad FAQs
              </h2>
              <div className="mt-8 divide-y divide-border rounded-lg border border-border">
                {product.faqs.map((faq) => (
                  <details key={faq.question} className="group p-5 md:p-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-medium text-foreground md:text-base [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ChevronDown className="size-4 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ) : null}

          {related.length ? (
            <div className="mt-24">
              <h2 className="text-3xl">More in {catLabel}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}






/*
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categoryName, getProduct, products, subcategoryName } from "@/data/products";
import { waMessages } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { AreaCalculator } from "@/components/AreaCalculator";
import { categoryToCalculatorTab } from "@/lib/calculator";
import { ProductImageCarousel } from "@/components/ProductImageCarousel";
import { ProductPdfs } from "@/components/ProductPdfs";
import { CarpetSeriesGrid } from "@/components/CarpetSeriesGrid";

export const Route = createFileRoute("/products_/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    return {
      links: [
        {
          rel: "canonical",
          href: `https://www.steinerinterior.com/products/${product.id}`,
        },
      ],
      meta: [
        { title: `${product.name} | ${siteConfig.name}` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} | ${siteConfig.name}` },
        { property: "og:description", content: product.description },
      ],
    };
  },
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const sub = subcategoryName(product.category, product.subcategory);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const calcTab = categoryToCalculatorTab(product.category);

  return (
    <>
      <PageHero eyebrow={categoryName(product.category)} title={product.name} />

      <section className="py-16 md:py-24">
        <div className="container-lux">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-4" /> Back to products
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ProductImageCarousel images={product.images} fallback={product.image} alt={product.name} />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="eyebrow">{categoryName(product.category)}</p>
              {sub ? (
                <p className="mt-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {sub}
                </p>
              ) : null}
              <h2 className="mt-4 text-4xl md:text-5xl">{product.name}</h2>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <h3 className="mt-10 text-xs uppercase tracking-[0.24em] text-foreground">Features</h3>
              <ul className="mt-4 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" /> {f}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-xs uppercase tracking-[0.24em] text-foreground">
                Available Variations
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.variations.map((v) => (
                  <span
                    key={v}
                    className="rounded-full border border-border bg-secondary px-4 py-2 text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {v}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <WhatsAppButton
                  size="lg"
                  label="Ask About This Product"
                  message={waMessages.product(product.name)}
                />
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Request a quote</Link>
                </Button>
              </div>
            </Reveal>
          </div>

          {product.pdfs?.length ? <ProductPdfs pdfs={product.pdfs} /> : null}
          {product.seriesGroup ? <CarpetSeriesGrid /> : null}

          {calcTab ? (
            <div className="mt-24 border-t border-border pt-16">
              <h2 className="text-3xl">How Much Do You Need?</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Estimate the quantity for your space before you order.
              </p>
              <div className="mt-8">
                <AreaCalculator defaultTab={calcTab} />
              </div>
            </div>
          ) : null}

          {related.length ? (
            <div className="mt-24">
              <h2 className="text-3xl">More in {categoryName(product.category)}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
*/