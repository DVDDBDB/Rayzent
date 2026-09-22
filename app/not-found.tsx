import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="center-page">
      <div>
        <div className="eyebrow" style={{ justifyContent: "center" }}>Error 404</div>
        <h1>This page does not exist.</h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          The link may be out of date, or the page may have moved. Everything we build is
          one click away from the homepage.
        </p>
        <Link className="button" href="/">
          Back to home <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
