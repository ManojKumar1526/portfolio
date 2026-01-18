import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for now, can switch
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Manoj Kumar | Portfolio",
    description: "Physics student & Full-Stack Developer showcasing projects and skills.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
