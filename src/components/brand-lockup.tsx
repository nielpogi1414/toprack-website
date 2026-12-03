import Link from "next/link";
import Image from "next/image";

export function BrandLockup({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand-lockup${inverse ? " brand-lockup--inverse" : ""}`} href="/" aria-label="TOP RACK Allied Marketing Services home">
      <Image
        className="brand-lockup__image"
        src="/brand/toprack-logo.png"
        alt=""
        width={1366}
        height={551}
      />
    </Link>
  );
}
