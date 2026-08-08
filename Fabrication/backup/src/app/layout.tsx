import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sri Thirumal Fabrications | Premium Industrial Mechanical Engineering Contractor",
  description: "Sri Thirumal Fabrications is a leading industrial engineering contractor since 1997. Serving Fortune 500 companies with SS/MS Pipeline, Structural Steel, Equipment Erection, Tank Fabrication, and Turnaround Plant Maintenance across India.",
  keywords: [
    "Industrial Fabrication", "Mechanical Contractor", "Pipeline Fabrication",
    "SS MS Fabrication", "Tank Fabrication", "Plant Maintenance",
    "Engineering Contractor", "Tamil Nadu", "Cuddalore", "Sri Thirumal Fabrications",
    "Equipment Erection", "Refinery Piping", "ASME Piping Standards"
  ],
  authors: [{ name: "Sri Thirumal Fabrications" }],
  generator: "Next.js",
  applicationName: "Sri Thirumal Fabrications AI Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable} dark`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'dark';
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              })()
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased text-[var(--foreground)] bg-[var(--background)] selection:bg-[#C89B3C] selection:text-[#050E1A]" suppressHydrationWarning>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
