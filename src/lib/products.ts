// One status wording for the whole site until the verified product inventory arrives.
export const PRODUCT_STATUS_LABEL = "Status to be confirmed";

// Approved six-product public catalogue. The original portfolio below remains intact
// for homepage presentation and legacy /products/:slug detail routes.
export const officialProducts = [
  {
    name: "SULTANIX Business",
    slug: "business",
    description:
      "Planned business management capabilities spanning CRM, invoicing, inventory and operations.",
    status: "Planned",
    icon: "business",
  },
  {
    name: "SULTANIX Assist",
    slug: "assist",
    description:
      "Planned AI assistants, WhatsApp and website chatbots, customer support and automation.",
    status: "Planned",
    icon: "automation",
  },
  {
    name: "SULTANIX Edu",
    slug: "edu",
    description:
      "Planned school management capabilities for student records, CBT, examinations and results.",
    status: "Planned",
    icon: "learning",
  },
  {
    name: "SULTANIX Secure",
    slug: "secure",
    description:
      "Planned cybersecurity assessments, website protection, monitoring and security awareness.",
    status: "Planned",
    icon: "secure",
  },
  {
    name: "SULTANIX Intelligence",
    slug: "intelligence",
    description:
      "Planned tools for document processing, extraction, translation, summarisation and data analysis.",
    status: "Planned",
    icon: "intelligence",
  },
  {
    name: "SULTANIX AI Studio",
    slug: "ai-studio",
    description:
      "Foundation preview for an AI workspace. Chat, writing, design, image, video, research and productivity capabilities are planned; live AI services are not available.",
    status: "Foundation Preview",
    icon: "studio",
  },
] as const;

export const productCategories = [
  {
    name: "AI & Technology",
    introduction: "AI-powered products, digital tools and technology solutions.",
    products: [
      {
        name: "SULTANIX AI Studio",
        slug: "ai-studio",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "studio",
      },
      {
        name: "SULTANIX Chef AI",
        slug: "chef-ai",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "chef",
      },
      {
        name: "SULTANIX Automation",
        slug: "automation",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "automation",
      },
      {
        name: "SULTANIX Connect",
        slug: "connect",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "connect",
      },
      {
        name: "SULTANIX AI Solutions",
        slug: "ai-solutions",
        description: "A product in the SULTANIX digital ecosystem.",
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
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "business",
      },
      {
        name: "SULTANIX Services",
        slug: "services",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "services",
      },
      {
        name: "SULTANIX Market",
        slug: "market",
        description: "A product in the SULTANIX digital ecosystem.",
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
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "learning",
      },
      {
        name: "SULTANIX Library",
        slug: "library",
        description: "A product in the SULTANIX digital ecosystem.",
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
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "jobs",
      },
      {
        name: "SULTANIX Agro",
        slug: "agro",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "agro",
      },
      {
        name: "SULTANIX Properties",
        slug: "properties",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "properties",
      },
      {
        name: "SULTANIX Mobility",
        slug: "mobility",
        description: "A product in the SULTANIX digital ecosystem.",
        icon: "mobility",
      },
      {
        name: "SULTANIX Events",
        slug: "events",
        description: "A product in the SULTANIX digital ecosystem.",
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
