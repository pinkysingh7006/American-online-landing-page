import './globals.css';

export const metadata = {
  title: 'American Online School',
  description: 'The Most Trusted & Recommended Online Academy',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">{children}</body>
    </html>
  );
}
