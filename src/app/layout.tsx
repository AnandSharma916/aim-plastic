import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Floating } from "@/components/floating";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { Motion } from "@/components/motion";
import { Popup } from "@/components/popup";
import { site } from "@/lib/site";
import "./globals.css";
import "./sections.css";
import "./pages.css";
import "./responsive.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Aim Plastic | PVC compound manufacturer in Delhi", template: "%s | Aim Plastic" },
  description:
    "Aim Plastic manufactures PVC cable compound, flame retardant, lead-free and OEM PVC compounds in Bawana, Delhi.",
  openGraph: { siteName: site.name, locale: "en_IN", type: "website", images: ["/img/banner/cable.jpg"] },
};

export const viewport: Viewport = { themeColor: "#071a3d", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <Loader />
        <Header />
        {children}
        <Footer />
        <Floating />
        <Popup />
        <Motion />
      </body>
    </html>
  );
}
