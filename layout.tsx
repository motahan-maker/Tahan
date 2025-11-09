import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mohamed Abdel Salam El-Tahan | Portfolio",
  description: "Personal portfolio of Mohamed Abdel Salam El-Tahan, a Data Science student at the Faculty of Artificial Intelligence, Menoufia University.",
  keywords: ["Mohamed Abdel Salam El-Tahan", "Data Science", "Artificial Intelligence", "Portfolio", "Next.js", "Data Analyst"],
  authors: [{ name: "Mohamed Abdel Salam El-Tahan" }],
  openGraph: {
    title: "Mohamed Abdel Salam El-Tahan | Portfolio",
    description: "Personal portfolio of Mohamed Abdel Salam El-Tahan, a Data Science student at the Faculty of Artificial Intelligence, Menoufia University.",
    url: "https://fbqrfclk.manus.space",
    siteName: "Mohamed Abdel Salam El-Tahan's Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 600,
        alt: "Mohamed Abdel Salam El-Tahan Profile",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Abdel Salam El-Tahan | Portfolio",
    description: "Personal portfolio of Mohamed Abdel Salam El-Tahan, a Data Science student at the Faculty of Artificial Intelligence, Menoufia University.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
