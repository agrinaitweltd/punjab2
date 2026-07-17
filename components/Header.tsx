import { readFragment } from "@/lib/fragment";

export default function Header() {
  const html = readFragment("header.html");
  return (
    <header
      className="site-header header-parallax style_header_2"
      role="banner"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
