import Link from "next/link";
import { BrandLockup } from "@/components/brand-lockup";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main page-gutter">
        <div className="site-footer__identity">
          <BrandLockup inverse />
          <p>People and retail execution, working side by side.</p>
        </div>
        <div className="site-footer__columns">
          <div><span className="eyebrow">Explore</span><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/careers">Careers</Link></div>
          <div><span className="eyebrow">Connect</span><Link href="/contact">Contact</Link><a href="https://www.facebook.com/share/19LxVaKkG2/" target="_blank" rel="noreferrer">Facebook</a><Link href="/portal/">Training Portal</Link></div>
        </div>
      </div>
      <div className="site-footer__bottom page-gutter">
        <span>© {new Date().getFullYear()} TOP RACK Allied Marketing Services</span>
        <span>Philippines</span>
      </div>
    </footer>
  );
}
