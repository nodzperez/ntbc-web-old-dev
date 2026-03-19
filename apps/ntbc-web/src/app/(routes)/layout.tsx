export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="font-sans bg-[url('/images/paper.png')] bg-repeat bg-auto">
      {children}
    </main>
  );
}
