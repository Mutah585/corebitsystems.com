import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#00C2C2" />
      </head>
      
      <body className="text-corebit-light antialiased">
        {children}
      </body>
    </html>
  );
}