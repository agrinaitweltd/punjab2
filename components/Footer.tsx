import { readFragment } from "@/lib/fragment";

export default function Footer() {
  const html = readFragment("footer.html");
  return (
    <footer
      className="site-footer footer-4"
      role="contentinfo"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
