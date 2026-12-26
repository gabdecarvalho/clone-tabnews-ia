import './globals.css';

export const metadata = {
  title: 'Fica comigo hoje? · Diários de uma Apotecária',
};

export const viewport = {
  themeColor: '#172c28',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
