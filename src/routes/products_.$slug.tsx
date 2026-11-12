import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/content-pages";
import { getProductBySlug } from "@/lib/products";

export const Route = createFileRoute("/products_/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Product"} | SULTANIX TECHNOLOGIES LTD` },
      {
        name: "description",
        content: loaderData?.description ?? "A product in the SULTANIX digital ecosystem.",
      },
      {
        property: "og:title",
        content: `${loaderData?.name ?? "Product"} | SULTANIX TECHNOLOGIES LTD`,
      },
      {
        property: "og:description",
        content: loaderData?.description ?? "A product in the SULTANIX digital ecosystem.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductDetailRoute,
});

function ProductDetailRoute() {
  const product = Route.useLoaderData();
  return <ProductDetailPage product={product} />;
}