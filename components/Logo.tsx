import Link from "next/link";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href} aria-label="RayzentLabs — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.svg" alt="" width={34} height={34} aria-hidden="true" />
      <span>
        Rayzent<span className="accent">Labs</span>
      </span>
    </Link>
  );
}
