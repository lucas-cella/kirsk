import "./globals.css";

export const metadata = { title: "Meu playground particular!" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
