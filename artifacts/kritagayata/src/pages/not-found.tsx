import { Link } from "wouter";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "hsl(36,30%,97%)" }}>
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-24">
        <motion.div
          className="text-center max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="text-8xl font-serif font-bold mb-4"
            style={{ color: "hsl(345,60%,14%)" }}
          >
            404
          </div>
          <h1
            className="font-serif text-2xl font-semibold mb-3"
            style={{ color: "hsl(345,30%,15%)" }}
          >
            Page Not Found
          </h1>
          <p className="text-sm leading-relaxed mb-8" style={{ color: "hsl(345,15%,45%)" }}>
            The page you're looking for doesn't exist. It may have been moved or the link might be incorrect.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-7 py-2.5 rounded font-medium text-sm transition-all hover:brightness-110"
            style={{
              backgroundColor: "hsl(345,60%,14%)",
              color: "hsl(36,30%,95%)",
            }}
          >
            ← Back to Home
          </Link>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
