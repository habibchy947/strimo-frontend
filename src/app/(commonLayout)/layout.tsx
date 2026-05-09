export default function CommonLayout({
  children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
        <h1>CommonLayout</h1>
            {children}
        </>
    );
}
