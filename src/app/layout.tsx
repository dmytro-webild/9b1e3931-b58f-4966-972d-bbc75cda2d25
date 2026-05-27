import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito } from "next/font/google";



export const metadata: Metadata = {
  title: 'Foodie Palace | Luxury Dining Experience',
  description: 'Indulge in an exquisite culinary journey at Foodie Palace, offering a luxurious dining experience with a modern twist. Discover our gourmet menu, elegant ambiance, and impeccable service.',
  openGraph: {
    "title": "Foodie Palace | Luxury Dining Experience",
    "description": "Indulge in an exquisite culinary journey at Foodie Palace, offering a luxurious dining experience with a modern twist. Discover our gourmet menu, elegant ambiance, and impeccable service.",
    "url": "https://foodiepalace.com",
    "siteName": "Foodie Palace",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/salad-with-red-caviar-salmon-avocado_140725-6797.jpg",
        "alt": "Gourmet dish at Foodie Palace"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Foodie Palace | Luxury Dining Experience",
    "description": "Indulge in an exquisite culinary journey at Foodie Palace, offering a luxurious dining experience with a modern twist. Discover our gourmet menu, elegant ambiance, and impeccable service.",
    "images": [
      "http://img.b2bpic.net/free-photo/salad-with-red-caviar-salmon-avocado_140725-6797.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunito.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
