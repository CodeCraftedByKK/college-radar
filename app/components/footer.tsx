import Link from "next/link";
import { LogoMark } from "./header";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link href="/" className="logo">
            <LogoMark />
            <span>College Radar</span>
          </Link>
          <div className="footer-links">
            <Link href="/#how-it-works">About</Link>
            <a href="#privacy">Privacy</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">
            Predictions are based on previous years&apos; counselling data and do not guarantee admission.
            <br />
            Always verify with official sources.
          </p>
          <span>© 2026 College Radar</span>
        </div>
      </div>
    </footer>
  );
}