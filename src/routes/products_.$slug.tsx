import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/content-pages";
import { absoluteSeoUrl } from "@/lib/seo";
import { getProductBySlug } from "@/lib/products";

export const Route = createFileRoute("/products_/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData, params }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Product"} | SULTANIX TECHNOLOGIES LTD` },
      {
        name: "description",
        content: `${loaderData?.name ?? "This product"} is part of the SULTANIX TECHNOLOGIES LTD digital ecosystem. Official product information is awaiting confirmation.`,
      },
      {
        property: "og:title",
        content: `${loaderData?.name ?? "Product"} | SULTANIX TECHNOLOGIES LTD`,
      },
      {
        property: "og:description",
        content: `${loaderData?.name ?? "This product"} is part of the SULTANIX TECHNOLOGIES LTD digital ecosystem. Official product information is awaiting confirmation.`,
      },
      { property: "og:url", content: absoluteSeoUrl(`/products/${params.slug}`) },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl(`/products/${params.slug}`) }],
  }),
  component: ProductDetailRoute,
});

function ProductDetailRoute() {
  const product = Route.useLoaderData();
  return <ProductDetailPage product={product} />;
}
