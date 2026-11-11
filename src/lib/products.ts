export const productCategories = [
  {
    name: "AI & Technology",
    introduction: "AI-powered products, digital tools and technology solutions.",
    products: [
      {
        name: "SULTANIX AI Studio",
        slug: "ai-studio",
        description: "An AI product in the SULTANIX digital ecosystem.",
        icon: "studio",
      },
      {
        name: "SULTANIX Chef AI",
        slug: "chef-ai",
        description: "An AI product focused on culinary use cases.",
        icon: "chef",
      },
      {
        name: "SULTANIX Automation",
        slug: "automation",
        description: "Technology solutions focused on automation.",
        icon: "automation",
      },
      {
        name: "SULTANIX Connect",
        slug: "connect",
        description: "A digital product within the SULTANIX ecosystem.",
        icon: "connect",
      },
      {
        name: "SULTANIX AI Solutions",
        slug: "ai-solutions",
        description: "AI-powered applications, software solutions and services.",
        icon: "solutions",
      },
    ],
  },
  {
    name: "Business & Digital Solutions",
    introduction: "A growing portfolio for business and digital needs.",
    products: [
      {
        name: "SULTANIX Business",
        slug: "business",
        description: "A digital product for business use cases.",
        icon: "business",
      },
      {
        name: "SULTANIX Services",
        slug: "services",
        description: "Technology services from the SULTANIX portfolio.",
        icon: "services",
      },
      {
        name: "SULTANIX Market",
        slug: "market",
        description: "A digital marketplace concept in the portfolio.",
        icon: "market",
      },
    ],
  },
  {
    name: "Education & Knowledge",
    introduction: "Products for learning and digital knowledge.",
    products: [
      {
        name: "SULTANIX Learning",
        slug: "learning",
        description: "A learning-focused product in the SULTANIX portfolio.",
        icon: "learning",
      },
      {
        name: "SULTANIX Library",
        slug: "library",
        description: "A digital library concept in the portfolio.",
        icon: "library",
      },
    ],
  },
  {
    name: "Digital Ventures",
    introduction: "Explorations across a range of digital sectors.",
    products: [
      {
        name: "SULTANIX Jobs",
        slug: "jobs",
        description: "A jobs-focused digital venture in the portfolio.",
        icon: "jobs",
      },
      {
        name: "SULTANIX Agro",
        slug: "agro",
        description: "An agriculture-focused digital venture in the portfolio.",
        icon: "agro",
      },
      {
        name: "SULTANIX Properties",
        slug: "properties",
        description: "A property-focused digital venture in the portfolio.",
        icon: "properties",
      },
      {
        name: "SULTANIX Mobility",
        slug: "mobility",
        description: "A mobility-focused digital venture in the portfolio.",
        icon: "mobility",
      },
      {
        name: "SULTANIX Events",
        slug: "events",
        description: "An events-focused digital venture in the portfolio.",
        icon: "events",
      },
    ],
  },
] as const;

export type SultanixProduct = (typeof productCategories)[number]["products"][number];

export const allProducts = productCategories.flatMap((category) =>
  category.products.map((product) => ({ ...product, category: category.name })),
);

export function getProductBySlug(slug: string) {
  return allProducts.find((product) => product.slug === slug);
}