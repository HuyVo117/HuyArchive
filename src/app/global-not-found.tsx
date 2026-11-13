import Link from "next/link";
import "@/styles/globals.css";

export const metadata = { title: "404 | HUY // ARCHIVE", robots: { index: false, follow: false } };
export default function GlobalNotFound() {
  return <html lang="vi" data-theme="dark"><body><main className="route-page wrap"><span className="eyebrow">404 / H//ARCHIVE</span><h1 className="error-title">Không tìm thấy hồ sơ.</h1><p lang="en">Case file not found. This URL does not exist or the content has not been published.</p><div className="actions"><Link className="button primary" href="/vi">Trang chủ VI</Link><Link className="button secondary" href="/en" lang="en">English home</Link></div></main></body></html>;
}
