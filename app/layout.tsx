import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google"; // Start by creating/modifying `index.css`,
import "./globals.css";
import { clsx } from "clsx";

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-cormorant",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Kencho Matcha | The Ceremonial Ritual",
    description: "Experience the art of ceremonial grade stone-ground matcha from Uji.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={clsx(cormorant.variable, inter.variable, "bg-zen-bg antialiased")}>
                {children}
            </body>
        </html>
    );
}
