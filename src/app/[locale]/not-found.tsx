import Link from "next/link";

export default function NotFound() {
  return <div className="route-page wrap"><span className="eyebrow">404 / H//ARCHIVE</span><h1 className="error-title">Không tìm thấy hồ sơ.</h1><p lang="en">Case file not found. This content may not be published yet.</p><div className="actions"><Link className="button primary" href="/vi">Trang chủ VI</Link><Link className="button secondary" href="/en" lang="en">English home</Link></div></div>;
}
