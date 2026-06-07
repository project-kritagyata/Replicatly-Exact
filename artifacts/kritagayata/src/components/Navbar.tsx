import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Instagram } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/projectkritagyata";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScorLtLhXrCs-lU5G_D5fGcKuYwMyGMQ_DaUz8sEzSAPVOljQ/viewform";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/our-work", label: "Our Work" },
    { href: "/gallery", label: "Gallery" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="navbar"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="Project Kritagyata"
                className="h-10 w-10 rounded-full object-cover border-2 border-[hsl(37,70%,58%)]"
                data-testid="navbar-logo"
              />
              <div className="flex flex-col">
                <span
                  className="font-serif text-lg font-semibold leading-tight"
                  style={{ color: "hsl(36,30%,95%)" }}
                >
                  Project Kritagyata
                </span>
                <span
                  className="text-xs tracking-widest"
                  style={{ color: "hsl(37,70%,65%)" }}
                >
                  कृतज्ञता
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                    location === link.href
                      ? "text-[hsl(37,70%,65%)] border-b border-[hsl(37,70%,58%)]"
                      : "text-[hsl(36,25%,80%)] hover:text-[hsl(37,70%,65%)]"
                  }`}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors duration-200 text-[hsl(36,25%,80%)] hover:text-[hsl(37,70%,65%)]"
              >
                <Instagram size={18} />
              </a>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium tracking-wide transition-colors duration-200 text-[hsl(36,25%,80%)] hover:text-[hsl(37,70%,65%)]"
                data-testid="nav-link-join-us"
              >
                Join Us
              </a>
              <button
                onClick={() => setDonateOpen(true)}
                className="ml-2 px-5 py-2 rounded text-sm font-semibold tracking-wide transition-all duration-200 hover:brightness-110"
                style={{
                  backgroundColor: "hsl(37,70%,58%)",
                  color: "hsl(345,60%,14%)",
                }}
                data-testid="navbar-donate-button"
              >
                Donate
              </button>
            </div>

            <button
              className="md:hidden p-2 rounded"
              style={{ color: "hsl(36,30%,95%)" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-testid="navbar-menu-toggle"
            >
              <span className="block w-5 h-0.5 bg-current mb-1 transition-all" />
              <span className="block w-5 h-0.5 bg-current mb-1 transition-all" />
              <span className="block w-5 h-0.5 bg-current transition-all" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            className="md:hidden border-t px-4 py-4 space-y-3"
            style={{
              backgroundColor: "hsl(345,50%,17%)",
              borderColor: "hsl(345,40%,25%)",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium py-2 px-3 rounded transition-colors"
                style={{
                  color: location === link.href ? "hsl(37,70%,65%)" : "hsl(36,25%,80%)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-medium py-2 px-3 rounded transition-colors"
              style={{ color: "hsl(36,25%,80%)" }}
              onClick={() => setMenuOpen(false)}
            >
              Join Us
            </a>
            <button
              onClick={() => {
                setMenuOpen(false);
                setDonateOpen(true);
              }}
              className="w-full mt-2 px-5 py-2 rounded text-sm font-semibold tracking-wide"
              style={{
                backgroundColor: "hsl(37,70%,58%)",
                color: "hsl(345,60%,14%)",
              }}
            >
              Donate
            </button>
          </div>
        )}
      </nav>

      {donateOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
          onClick={() => setDonateOpen(false)}
        >
          <div
            className="relative rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl"
            style={{ backgroundColor: "hsl(36,30%,97%)" }}
            onClick={(e) => e.stopPropagation()}
            data-testid="donate-modal"
          >
            <button
              className="absolute top-4 right-4 text-xl font-bold opacity-50 hover:opacity-100"
              onClick={() => setDonateOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h2
              className="font-serif text-2xl font-semibold mb-1"
              style={{ color: "hsl(345,60%,14%)" }}
            >
              Support Our Cause
            </h2>
            <p className="text-sm mb-6" style={{ color: "hsl(345,15%,45%)" }}>
              Every contribution, big or small, changes a life.
            </p>
            <div
              className="rounded-xl p-4 mb-5 inline-block"
              style={{ backgroundColor: "hsl(36,40%,92%)" }}
            >
              <img
                src="/qr.png"
                alt="Donation QR Code"
                className="w-48 h-48 object-contain mx-auto"
              />
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "hsl(345,15%,45%)" }}>
              UPI ID
            </p>
            <p
              className="text-base font-semibold font-mono tracking-wide"
              style={{ color: "hsl(345,60%,14%)" }}
            >
              8076659789@fam
            </p>
            <p className="text-xs mt-4 opacity-60" style={{ color: "hsl(345,15%,45%)" }}>
              Scan the QR code or use the UPI ID above to donate
            </p>
          </div>
        </div>
      )}
    </>
  );
}
