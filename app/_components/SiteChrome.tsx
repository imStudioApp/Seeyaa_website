import Image from "next/image";
import Link from "next/link";
import { ASSET_ROOT, GUIDE_PATH, infoLinks } from "../site";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Seeyaa home">
      <Image src={`${ASSET_ROOT}/app-icon.png`} alt="" width={38} height={38} />
      <span>seeyaa<span className="brand-period">.</span></span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="shell site-header">
      <Brand />
      <nav aria-label="Main navigation">
        <Link href="/#how-it-works">How it works</Link>
        <Link href={GUIDE_PATH}>Walk guide</Link>
        <Link href="/#faq">FAQ</Link>
      </nav>
      <Link href="/#preview" className="nav-cta">See Seeyaa in motion</Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="shell site-footer">
      <Brand />
      <nav aria-label="Footer navigation">
        {infoLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <small>© 2026 Seeyaa</small>
    </footer>
  );
}
