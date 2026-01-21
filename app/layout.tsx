import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Equation Media",
  description:
    "Equation Media is an independent agency designed for a world in motion. We blend data intelligence with cultural understanding to deliver connected media strategies that drive impact and performance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        {children}
      </body>
    </html>
  );
}
