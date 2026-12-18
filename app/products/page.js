import ProductsClient from "./ProductsClient";

export const metadata = {
  title: "RO Water Purifier in Bangalore | Shop All Brands | VRS",
  description:
    "Buy an RO water purifier in Bangalore from Aquaguard, Kent, AO Smith & more. Alkaline, copper & commercial RO, free installation and free TDS test.",
  keywords: [
    "RO water purifier in Bangalore",
    "alkaline water purifier in Bangalore",
    "copper water purifier in Bangalore",
    "commercial RO plants in Bangalore",
    "buy RO water purifier",
    "RO filters and spare parts",
    "Aquaguard",
    "Kent",
    "AO Smith",
    "Livpure",
    "Pureit",
  ],
  alternates: {
    canonical: "https://www.vrswaterpurifiersalesandservices.com/products/",
  },
  openGraph: {
    title: "RO Water Purifier in Bangalore | Shop All Brands | VRS",
    description:
      "Buy an RO water purifier in Bangalore from Aquaguard, Kent, AO Smith & more. Alkaline, copper & commercial RO, free installation and free TDS test.",
    url: "https://www.vrswaterpurifiersalesandservices.com/products/",
    type: "website",
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
