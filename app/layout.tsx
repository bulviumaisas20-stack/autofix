import type { Metadata } from "next"
import { Chakra_Petch, Mulish } from "next/font/google"
import "./globals.css"

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-chakra-petch",
})

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mulish",
})

export const metadata: Metadata = {
  title: "Autofix - Auto Maintenance & Repair Service",
  description: "Professional auto maintenance and repair services with talented engineers & mechanics",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@40,600,0,0"
        />
      </head>
      <body className={`${chakraPetch.variable} ${mulish.variable}`}>{children}</body>
    </html>
  )
}
