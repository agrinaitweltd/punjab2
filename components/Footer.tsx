import { readFragment } from "@/lib/fragment";

export default function Footer() {
  const html = readFragment("footer.html");
  return (
    <div
      className="shopify-section"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
