"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/nav-links";

const WHATSAPP_HREF = `https://wa.me/593992681212?text=${encodeURIComponent(
  "Hola INGELPOWER, quisiera más información sobre sus servicios.",
)}`;

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const applyHeaderShadow = () => {
      setIsScrolled(window.scrollY > 8);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(applyHeaderShadow);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div>Energía que trasciende — Ingeniería eléctrica y media tensión</div>
          <div className="topbar-links">
            <a href="mailto:ingenieria@ingelpower.com">ingenieria@ingelpower.com</a>
            <a href="mailto:proyectos@ingelpower.com">proyectos@ingelpower.com</a>
          </div>
        </div>
      </div>

      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-wrap">
          <Link href="/" className="logo-link">
            <Image src="/assets/logo.svg" alt="INGELPOWER" width={238} height={55} priority />
          </Link>
          <a
            className="header-wa"
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp al +593 99 268 1212"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347zM12.001 2C6.478 2 2 6.477 2 12c0 2.115.654 4.08 1.771 5.708L2.5 22l4.428-1.246A9.958 9.958 0 0 0 12.001 22C17.523 22 22 17.523 22 12S17.523 2 12.001 2zm0 18.19a8.15 8.15 0 0 1-4.153-1.145l-.298-.176-2.632.74.706-2.567-.193-.264A8.19 8.19 0 1 1 20.19 12c0 4.518-3.674 8.19-8.189 8.19z" />
            </svg>
            <span>+593 99 268 1212</span>
          </a>
          <nav className={`main-nav${isNavOpen ? " open" : ""}`}>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={pathname === link.href ? "active" : ""}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-cta">
            <Link href="/contacto" className="btn btn-ghost">
              Solicitar Cotización
            </Link>
            <button
              className="nav-toggle"
              aria-label="Abrir menú"
              aria-expanded={isNavOpen}
              onClick={() => setIsNavOpen((open) => !open)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
