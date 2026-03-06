import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import type { Metadata } from "next"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EntangledX - Africa's First Quantum Physics Startup",
  description:
    "EntangledX is Africa's first quantum physics startup, building software solutions, providing knowledge, and connecting experts to ensure Africa leads in quantum research.",
  keywords: "quantum physics, Africa, startup, quantum computing, quantum software, quantum research, EntangledX",
  authors: [{ name: "EntangledX Team" }],
  creator: "EntangledX",
  publisher: "EntangledX",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://entangledx.com",
    title: "EntangledX - Africa's First Quantum Physics Startup",
    description:
      "EntangledX is Africa's first quantum physics startup, building software solutions, providing knowledge, and connecting experts to ensure Africa leads in quantum research.",
    siteName: "EntangledX",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EntangledX - Africa's First Quantum Physics Startup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EntangledX - Africa's First Quantum Physics Startup",
    description:
      "EntangledX is Africa's first quantum physics startup, building software solutions, providing knowledge, and connecting experts to ensure Africa leads in quantum research.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://entangledx.com",
  },
  verification: {
    google: "verification_token",
  },
  category: "Technology",
  metadataBase: new URL("https://entangledx.com"),
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#000000" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "EntangledX",
              url: "https://entangledx.com",
              logo: "https://entangledx.com/logo.png",
              description:
                "Africa's first quantum physics startup, building software solutions, providing knowledge, and connecting experts to ensure Africa leads in quantum research.",
              foundingDate: "2025",
              founders: [
                {
                  "@type": "Person",
                  name: "EntangledX Founder",
                },
              ],
              address: {
                "@type": "PostalAddress",
                addressCountry: "Africa",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "info@entangledx.com",
              },
              sameAs: ["https://twitter.com/entangledx", "https://linkedin.com/company/entangledx"],
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

