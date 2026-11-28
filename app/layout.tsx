import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Açaí Floresta · Cardápio",
  description: "Açaí 100% puro, batido na hora, e casadinhos com creme. 303 Norte, Brasília.",
};

export const viewport: Viewport = {
  themeColor: "#efe2f6",
  // draw under the iPhone notch / home bar; the carousel pads itself with env(safe-area-inset-*)
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
