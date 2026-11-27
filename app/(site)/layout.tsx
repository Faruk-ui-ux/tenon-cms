import { Header } from "@/components/Header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <span className="logo">TENON</span>
          <span>Handmade furniture · Solid oak · Every dimension published</span>
        </div>
      </footer>
    </>
  );
}
