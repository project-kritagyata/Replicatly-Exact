import { Link } from "wouter";

export default function Footer() {
  return (
    <footer
      className="py-12 px-4 border-t"
      style={{
        backgroundColor: "hsl(345,60%,14%)",
        borderColor: "hsl(345,40%,25%)",
      }}
      data-testid="footer"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Project Kritagyata"
                className="h-10 w-10 rounded-full object-cover border-2"
                style={{ borderColor: "hsl(37,70%,58%)" }}
              />
              <div>
                <div
                  className="font-serif text-lg font-semibold leading-tight"
                  style={{ color: "hsl(36,30%,95%)" }}
                >
                  Project Kritagyata
                </div>
                <div
                  className="text-xs tracking-widest"
                  style={{ color: "hsl(37,65%,60%)" }}
                >
                  कृतज्ञता
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "hsl(36,20%,70%)" }}>
              A youth-led NGO dedicated to giving back through meaningful community service across India.
            </p>
          </div>

          <div>
            <h3
              className="font-semibold text-sm tracking-wider uppercase mb-4"
              style={{ color: "hsl(37,70%,58%)" }}
            >
              Navigate
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/our-work", label: "Our Work" },
                { href: "/gallery", label: "Gallery" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors"
                    style={{ color: "hsl(36,20%,70%)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScorLtLhXrCs-lU5G_D5fGcKuYwMyGMQ_DaUz8sEzSAPVOljQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:opacity-80"
                  style={{ color: "hsl(36,20%,70%)" }}
                >
                  Join Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="font-semibold text-sm tracking-wider uppercase mb-4"
              style={{ color: "hsl(37,70%,58%)" }}
            >
              Connect
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.instagram.com/projectkritagyata"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:opacity-80 flex items-center gap-2"
                  style={{ color: "hsl(36,20%,70%)" }}
                  data-testid="footer-instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  @projectkritagyata
                </a>
              </li>
              <li>
                <a
                  href="mailto:projectkritagyata@gmail.com"
                  className="text-sm transition-colors hover:opacity-80"
                  style={{ color: "hsl(36,20%,70%)" }}
                >
                  projectkritagyata@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-6 border-t text-center text-xs"
          style={{
            borderColor: "hsl(345,40%,25%)",
            color: "hsl(36,15%,50%)",
          }}
        >
          © {new Date().getFullYear()} Project Kritagyata. Made with{" "}
          <span style={{ color: "hsl(37,70%,58%)" }}>♥</span> for the community.
        </div>
      </div>
    </footer>
  );
}
