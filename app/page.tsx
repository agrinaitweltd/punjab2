import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { readFragment } from "@/lib/fragment";

export const metadata: Metadata = {
  title: "Exotic Fruits | Buy Rare Exotic Fruit Online - UK Delivery",
  description:
    "British Rare & Exotic Fruit Specialists - Buy some of the tastiest, healthy, fresh rare & exotic fruits online, next day UK delivery",
  alternates: {
    canonical: "https://exoticfruits.co.uk/",
  },
  openGraph: {
    type: "website",
    title: "Exotic Fruits | Buy Rare Exotic Fruit Online - UK Delivery",
    description:
      "British Rare & Exotic Fruit Specialists - Buy some of the tastiest, healthy, fresh rare & exotic fruits online, next day UK delivery",
    url: "https://exoticfruits.co.uk/",
    siteName: "Exotic Fruits",
    images: [
      {
        url: "https://cdn.shopify.com/s/files/1/0512/2542/8161/files/Exotic_Fruits_-_UKs_Leading_Exotic_Fruit_Supplier.jpg?v=1639795800",
        width: 2500,
        height: 1667,
      },
    ],
  },
};

export default function Home() {
  const mainHtml = readFragment("main.html");
  return (
    <>
      <Header />
      <main
        className="main-content"
        role="main"
        dangerouslySetInnerHTML={{ __html: mainHtml }}
      />
      <Footer />
    </>
  );
}
