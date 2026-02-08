import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Tabler Dashboard",
    description: "Professional dashboard with Tabler-style sidebar",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            {/* 
        IMPORTANT: Add these classes for full viewport height:
        - h-full on both html and body
        - antialiased for crisp text
        - bg-slate-50 dark:bg-slate-950 for theme background
      */}
            <body
                className={`${inter.className} h-full bg-slate-50 antialiased dark:bg-slate-950`}
            >
                {children}
            </body>
        </html>
    );
}
