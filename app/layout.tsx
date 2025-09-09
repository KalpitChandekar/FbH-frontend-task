import "./globals.css";

export const metadata = {
  title: "Forests by Heartfulness",
  description:
    "Creating a greener, more sustainable future through forest restoration and conservation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
