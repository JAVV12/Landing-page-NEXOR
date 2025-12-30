import "./globals.css";

export const metadata = {
  title: "Landing Page - Alejandro Valencia",
  description: "Mentoring de Liderazgo Personal",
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
