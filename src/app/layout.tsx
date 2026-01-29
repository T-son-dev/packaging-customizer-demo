import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PackDesigner Pro - Custom Packaging Design Tool",
  description: "Design and customize your packaging with our professional editor. Integrated with DiecutTemplates API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
