"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const whyLinks = [
  ["Why Families Choose Us", "/why-oj#why-families"],
  ["Trusted Care In Your Home", "/why-oj#trusted-care"],
  ["Compassionate Care, Better Life", "/why-oj#promise"],
  ["Support Systems", "/why-oj#support-systems"],
  ["Technology in Care", "/why-oj#technology"],
];

const aboutLinks = [
  ["A Letter from the Founder", "/about#founder"],
  ["Who We Are", "/about#who-we-are"],
  ["Our Team", "/about#who-we-are"],
  ["Core Values", "/about#why-oj"],
  ["Our Philosophy", "/about#dignity"],
  ["Family Education", "/about#family-education"],
  ["Quality Assurance", "/about#quality"],
];

const serviceLinks = [
  ["Personal Care", "/personal-care"],
  ["Companion Care", "/companion-care"],
  ["Memory & Dementia Care", "/memory-care"],
  ["Cognitive Wellness", "/cognitive-wellness"],
  ["Recovery & Transitional Care", "/recovery-care"],
  ["Chronic Disease Management", "/chronic-care"],
  ["Respite Care", "/respite-care"],
  ["Medication Support", "/medication-support"],
];

const mobileLinks = [
  ["About Us", "/about", aboutLinks],
  ["Services", "/services", serviceLinks],
  ["Why OJ", "/why-oj", whyLinks],
  ["Testimonials", "/testimonials", []],
  ["Contact", "/contact", []],
] as const;

function Brand() {
  return (
    <Link className="flex shrink-0 items-center no-underline" href="/">
      <Image
        src="/images/oj-home-care-logo.jpg"
        alt="OJ Home Care logo"
        width={52}
        height={52}
        className="mr-3.5 h-[52px] w-[52px] rounded-full bg-white object-cover max-[420px]:mr-2 max-[420px]:h-11 max-[420px]:w-11"
        priority
      />
      <span className="text-[23px] leading-tight font-bold text-white max-[1399px]:text-lg max-[420px]:text-lg">
        OJ Home Care
        <small className="block text-[13px] font-normal tracking-[0.04em] text-[#7FB5AE] max-[767px]:hidden">
          Caring Hearts, Helping Hands
        </small>
      </span>
    </Link>
  );
}

function navLinkClass(active: boolean) {
  return `whitespace-nowrap text-[15px] no-underline transition-colors max-[1399px]:text-sm ${
    active
      ? "font-semibold text-[#7FD1C8] underline decoration-[#7FD1C8] decoration-2 underline-offset-[6px]"
      : "text-white hover:text-[#7FD1C8]"
  }`;
}

function Dropdown({
  title,
  href,
  links,
  active,
}: {
  title: string;
  href: string;
  links: string[][];
  active: boolean;
}) {
  return (
    <span className="group relative inline-block">
      <Link
        href={href}
        aria-haspopup="true"
        aria-current={active ? "page" : undefined}
        className={navLinkClass(active)}
      >
        {title}
      </Link>
      <span className="absolute top-full left-0 z-[200] hidden min-w-[260px] overflow-hidden rounded-b-2xl border border-t-0 border-white/10 bg-[#092D3C] py-2 shadow-[0_18px_38px_rgba(0,0,0,0.22)] group-hover:block group-focus-within:block">
        {links.map(([label, url]) => (
          <Link
            key={label}
            href={url}
            className="block whitespace-nowrap px-5 py-2.5 text-[15px] text-white no-underline transition-colors hover:bg-[#0F6E6E] focus-visible:bg-[#0F6E6E]"
          >
            {label}
          </Link>
        ))}
      </span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  function isActive(href: string) {
    const base = href.split("#")[0];
    if (base === "/") return pathname === "/";
    return pathname === base || pathname.startsWith(`${base}/`);
  }

  const servicesActive =
    isActive("/services") || serviceLinks.some(([, href]) => pathname === href);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    setOpenSection(null);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const container = mobileMenuRef.current;
      if (!container) return;

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(
        (element) =>
          element.tabIndex >= 0 &&
          !element.closest("[inert]") &&
          element.getClientRects().length > 0,
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!container.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className="sticky top-0 z-[1000]">
      <nav className="w-full border-b border-[rgba(0,0,0,0.05)] bg-[#092D3C] py-4 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
        <div className="mx-auto flex w-full max-w-[1300px] items-center justify-between px-10 max-[1100px]:px-6 max-[420px]:px-4">
          <Brand />
          <div className="hidden items-center gap-4 min-[1101px]:flex">
            <Link
              href="/services"
              aria-current={servicesActive ? "page" : undefined}
              className={navLinkClass(servicesActive)}
            >
              Services
            </Link>
            <Dropdown
              title="Why OJ"
              href="/why-oj"
              links={whyLinks}
              active={isActive("/why-oj")}
            />
            <Link
              href="/testimonials"
              aria-current={isActive("/testimonials") ? "page" : undefined}
              className={navLinkClass(isActive("/testimonials"))}
            >
              Testimonials
            </Link>
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={navLinkClass(isActive("/contact"))}
            >
              Contact
            </Link>
            <Dropdown
              title="About Us"
              href="/about"
              links={aboutLinks}
              active={isActive("/about")}
            />
            <Link
              href="/contact"
              className="whitespace-nowrap rounded-full bg-[linear-gradient(135deg,#0F807E_0%,#0B6669_100%)] px-5 py-2.5 font-semibold text-white no-underline shadow-[0_8px_22px_rgba(0,0,0,0.22)] ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(13,115,119,0.45)] hover:brightness-110 max-[1399px]:text-[13px]"
            >
              Schedule a Free Consultation
            </Link>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="hidden size-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] p-2 text-white transition-colors hover:bg-white/15 max-[1100px]:flex"
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </nav>

      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => closeMenu()}
        className={`fixed inset-0 z-[9998] border-0 bg-black/25 backdrop-blur-[3px] transition-opacity ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />
      <div
        className={`fixed inset-0 z-[9999] overflow-clip ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <aside
          ref={mobileMenuRef}
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute top-0 right-0 h-dvh flex-col rounded-l-[28px] border-l border-white/10 bg-[linear-gradient(180deg,#1D343C_0%,#152A32_55%,#10242B_100%)] shadow-[-18px_0_50px_rgba(0,0,0,0.4)] ${
            menuOpen
              ? "mobile-navigation-panel flex w-[270px] max-w-[78%] p-6"
              : "hidden"
          }`}
        >
          <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9ED8D0] uppercase">
              Menu
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => closeMenu()}
              aria-label="Close navigation menu"
              tabIndex={menuOpen ? 0 : -1}
              className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 p-0 text-[26px] leading-none text-white transition-colors hover:bg-white/10"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain pr-1">
            {mobileLinks.map(([label, href, children]) => {
              const submenuId = `mobile-submenu-${label
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, "")}`;
              const submenuOpen = openSection === label;

              return (
                <div key={label}>
                  {children.length > 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSection(openSection === label ? null : label)
                      }
                      aria-expanded={submenuOpen}
                      aria-controls={submenuId}
                      tabIndex={menuOpen ? 0 : -1}
                      className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-[0.95rem] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-white/[0.07]"
                    >
                      {label}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#9ED8D0] transition-transform duration-300 ease-out ${
                          submenuOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={href}
                      onClick={() => closeMenu(false)}
                      tabIndex={menuOpen ? 0 : -1}
                      className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold tracking-[0.08em] text-white uppercase no-underline transition-colors hover:bg-white/[0.07]"
                    >
                      {label}
                    </Link>
                  )}
                  {children.length > 0 && (
                    <div
                      id={submenuId}
                      aria-hidden={!submenuOpen}
                      inert={!submenuOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        submenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-2 ml-2 flex flex-col gap-0.5 border-l border-white/15 pl-2">
                          <Link
                            href={href}
                            onClick={() => closeMenu(false)}
                            tabIndex={menuOpen && submenuOpen ? 0 : -1}
                            className="flex min-h-9 items-center rounded-md px-3 py-2 text-[0.82rem] font-medium text-[#D7E5E8] no-underline transition-colors hover:bg-white/[0.06] hover:text-white"
                          >
                            Overview
                          </Link>
                          {children.map(([childLabel, childHref]) => (
                            <Link
                              key={childLabel}
                              href={childHref}
                              onClick={() => closeMenu(false)}
                              tabIndex={menuOpen && submenuOpen ? 0 : -1}
                              className="flex min-h-9 items-center rounded-md px-3 py-2 text-[0.82rem] font-normal text-[#9ED8D0] no-underline transition-colors hover:bg-white/[0.06] hover:text-white"
                            >
                              {childLabel}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <Link
            href="/contact"
            onClick={() => closeMenu(false)}
            tabIndex={menuOpen ? 0 : -1}
            className="mt-6 flex min-h-11 w-full shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#0F807E_0%,#0B6669_100%)] px-4 py-3 text-center text-[13px] leading-snug font-semibold tracking-[0.04em] text-white uppercase no-underline shadow-[0_10px_24px_rgba(0,0,0,0.3)] ring-1 ring-white/10 transition-all hover:brightness-110"
          >
            Schedule a Free Consultation
          </Link>
        </aside>
      </div>
    </header>
  );
}
