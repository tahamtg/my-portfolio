"use client"

import Link from "next/link";
import Image from "next/image";
import "@/app/camponents/header.css";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "react-responsive";

const navigation = [
  { label: "خانه", href: "/" },
  { label: "آغاز همکاری", href: "/contactme" },
  { label: "هویت من", href: "/my-identity" },
];

export default function Header() {

  const [scroll, setScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pathName = usePathname();

  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 769, maxWidth: 1024 });

  const isResponsive = isMobile || isTablet;

  useEffect(() => {

    const handlerScroll = () => {
      setScroll(window.scrollY > 145);
    };

    window.addEventListener("scroll", handlerScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handlerScroll);
    };

  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathName]);

  return (

    <header className={`header ${scroll ? "scrolled-header" : ""}`}>

      <div className="header-container">

        <Link href="/" className="header-logo">

          <span className="logo-text">
            TAHA's SPACE
          </span>

        </Link>

        {!isResponsive && (

          <div className="nav-cta">

            <nav className="header-nav" aria-label="منوی اصلی">

              {navigation.map((item, index) => (

                <Link
                  key={index}
                  href={item.href}
                  className={`nav-link ${pathName === item.href ? "active" : ""}`}
                >
                  {item.label}
                </Link>

              ))}

            </nav>

            <Link href="tel:09059627668" className="header-cta">
              ارتباط با من
            </Link>

          </div>

        )}

        {isResponsive && (

          <button
            className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="باز کردن منو"
            aria-expanded={menuOpen}
          >

            <Image
              src="/icons/horizontal-line-svgrepo-com.svg"
              alt=""
              width={25}
              height={25}
            />

            <Image
              src="/icons/horizontal-line-svgrepo-com.svg"
              alt=""
              width={25}
              height={25}
            />

          </button>

        )}

      </div>

      {isResponsive && (

        <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>

          <nav className="mobile-nav" aria-label="منوی اصلی">

            {navigation.map((item, index) => (

              <Link
                key={index}
                href={item.href}
                className={`mobile-nav-link ${pathName === item.href ? "active" : ""}`}
              >
                {item.label}
              </Link>

            ))}

          </nav>

          <Link href="tel:09059627668" className="mobile-cta">
            ارتباط با من
          </Link>

        </div>

      )}

    </header>

  );

}