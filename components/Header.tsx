import { readFragment } from "@/lib/fragment";

export default function Header() {
  const html = readFragment("header.html");
  return (
    <div
      className="wrapper-header wrapper_header_parallax"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
