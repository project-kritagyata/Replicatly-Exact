import { motion } from "framer-motion";
import { Heart, Users, Sparkles, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScorLtLhXrCs-lU5G_D5fGcKuYwMyGMQ_DaUz8sEzSAPVOljQ/viewform";

const perks = [
  {
    icon: Heart,
    title: "Make a Real Difference",
    description:
      "Every volunteer hour you give translates directly into impact on the ground — feeding families, educating children, healing communities.",
  },
  {
    icon: Users,
    title: "Join a Vibrant Community",
    description:
      "Become part of a passionate, growing network of 70+ changemakers from diverse backgrounds, all united by a love for service.",
  },
  {
    icon: Sparkles,
    title: "Grow as a Person",
    description:
      "Develop empathy, leadership, and problem-solving skills that no classroom can teach — through real-world community engagement.",
  },
];

export default function JoinUs() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "hsl(36,30%,97%)" }}>
      <Navbar />

      {/* Header */}
      <section
        className="pt-32 pb-16 px-4 text-center"
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="section-join-us-header"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-4 border"
            style={{
              backgroundColor: "hsl(345,45%,20%)",
              borderColor: "hsl(345,40%,30%)",
              color: "hsl(37,70%,65%)",
            }}
          >
            Be the change
          </div>
          <h1
            className="font-serif text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "hsl(36,30%,95%)" }}
            data-testid="join-us-heading"
          >
            Join Our Team
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "hsl(36,20%,72%)" }}>
            We're always looking for passionate individuals who want to contribute their time, skills, and energy to serving communities in need.
          </p>
        </motion.div>
      </section>

      {/* Why Volunteer */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="font-serif text-3xl md:text-4xl text-center mb-14"
            style={{ color: "hsl(345,30%,15%)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Why Volunteer with Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                className="p-7 rounded-2xl border text-center"
                style={{
                  backgroundColor: "hsl(36,25%,99%)",
                  borderColor: "hsl(36,22%,90%)",
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
                  style={{ backgroundColor: "hsl(36,40%,92%)" }}
                >
                  <perk.icon className="w-7 h-7" style={{ color: "hsl(345,60%,25%)" }} />
                </div>
                <h3
                  className="font-serif text-xl font-semibold mb-3"
                  style={{ color: "hsl(345,30%,15%)" }}
                >
                  {perk.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "hsl(345,15%,45%)" }}>
                  {perk.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section
        className="py-20 px-4"
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="section-apply"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-serif text-3xl md:text-4xl font-semibold mb-4"
              style={{ color: "hsl(36,30%,95%)" }}
            >
              Ready to Join the Movement?
            </h2>
            <p className="text-sm leading-relaxed mb-10" style={{ color: "hsl(36,20%,72%)" }}>
              Fill out our volunteer application form and we'll get in touch with you shortly. We welcome people of all backgrounds and skill sets — all you need is the will to make a difference.
            </p>
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-3.5 rounded font-semibold text-sm tracking-wide transition-all duration-200 hover:brightness-110"
              style={{
                backgroundColor: "hsl(37,70%,58%)",
                color: "hsl(345,60%,14%)",
              }}
              data-testid="apply-button"
            >
              Apply to Volunteer
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="mt-5 text-xs" style={{ color: "hsl(36,15%,55%)" }}>
              You'll be redirected to our application form. We usually respond within 3–5 business days.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h3
            className="font-serif text-2xl mb-3"
            style={{ color: "hsl(345,30%,15%)" }}
          >
            Have questions?
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "hsl(345,15%,45%)" }}>
            Reach out to us on Instagram or drop us an email — we'd love to hear from you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://www.instagram.com/projectkritagyata"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded border text-sm font-medium transition-all"
              style={{
                borderColor: "hsl(345,60%,14%)",
                color: "hsl(345,60%,14%)",
              }}
            >
              @projectkritagyata
            </a>
            <a
              href="mailto:projectkritagyata@gmail.com"
              className="px-6 py-2.5 rounded border text-sm font-medium transition-all"
              style={{
                borderColor: "hsl(345,60%,14%)",
                color: "hsl(345,60%,14%)",
              }}
            >
              projectkritagyata@gmail.com
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
