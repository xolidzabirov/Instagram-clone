export default function LayoutSettings({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <>
        <h1>Layout Settings</h1>
        {children}
      </>
    );
  }
  