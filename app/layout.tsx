import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "600"],
    style: ["normal", "italic"],
    variable: "--font-cormorant",
});

export const metadata: Metadata = {
    title: "Crimson | Crimson",
    description:
        "An exclusive, invitation-only community for visionary thinkers, creators, and leaders. Join a curated intellectual lifestyle experience.",
    keywords: [
        "exclusive community",
        "membership",
        "intellectual society",
        "leadership",
        "networking",
    ],
    openGraph: {
        title: "Crimson | Crimson",
        description:
            "An exclusive, invitation-only community for visionary thinkers, creators, and leaders.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} ${playfair.variable} ${cormorant.variable} font-sans bg-sym-dark text-sym-cream antialiased`}
            >
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
