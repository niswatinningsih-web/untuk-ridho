import "./globals.css";

export const metadata = {
  title: "Untuk Seseorang yang Pernah Menjadi Rumah",
  description: "Surat kenangan digital khusus untuk Ridho.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
