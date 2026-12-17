import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found. Explore OJ Home Care services or contact our team for help.",
};

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-inner">
        <p className="not-found-eyebrow">404 | Page Not Found</p>
        <h1 className="not-found-title">We couldn&apos;t find that page</h1>
        <p className="not-found-description">
          The link may have changed or the page may no longer be available. Let
          us help you find the care information you need.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="not-found-primary">
            Back to Home
          </Link>
          <Link href="/services" className="not-found-secondary">
            Explore Services
          </Link>
        </div>
        <p className="not-found-contact">
          Need help now? Call{" "}
          <a href="tel:+14047160100">(404) 716-0100</a> or{" "}
          <Link href="/contact">contact our team</Link>.
        </p>
      </div>
    </section>
  );
}
