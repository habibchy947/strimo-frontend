export default function UserDashboardLayout({
  children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
        <h1>User Dashboard Layout</h1>
            {children}
        </>
    );
}
