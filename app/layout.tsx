import Script from "next/script";
import { themeCssLinks } from "@/lib/theme-css";
import "./globals.css";

const themeScripts = [
  "/theme/shop/t/5/assets/jquery.min.js@v=56888366816115934351751885601",
  "/theme/shop/t/5/assets/jquery-cookie.min.js@v=72365755745404048181751885601",
  "/theme/shop/t/5/assets/lazysizes.min.js@v=84414966064882348651751885602",
  "/theme/shop/t/5/assets/vendor.min.js@v=23888304798037428931751885602",
  "/theme/shop/t/5/assets/api.jquery.js@v=13568615863607319991751885601",
  "/theme/s/javascripts/currencies.js",
  "/theme/shop/t/5/assets/jquery.currencies.min.js@v=93165953928473677901751885601",
  "/theme/shop/t/5/assets/jquery.sticky.js@v=20130159699687993421751885601",
  "/theme/shop/t/5/assets/halo.js@v=63572876629316041931751885601",
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        {themeCssLinks.map((href) => (
          <link key={href} rel="stylesheet" type="text/css" href={href} media="all" />
        ))}
      </head>
      <body data-url-lang="/">
        {children}
        {themeScripts.map((src) => (
          <Script key={src} src={src} strategy="beforeInteractive" />
        ))}
      </body>
    </html>
  );
}
