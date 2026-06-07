import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Globe, Users, Heart } from "lucide-react";
import { useGetProjectStats, useListProjects } from "@workspace/api-client-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useGetProjectStats();
  const { data: projects } = useListProjects();

  const featuredProjects = projects?.slice(0, 3) ?? [];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "hsl(36,30%,97%)" }}>
      <Navbar />

      {/* Hero */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-4 pt-36 pb-24 overflow-hidden"
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="section-hero"
      >
        <div
          className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_30%_50%,hsl(37,70%,58%)_0%,transparent_50%),radial-gradient(circle_at_70%_50%,hsl(37,70%,58%)_0%,transparent_50%)]"
          aria-hidden
        />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
            hidden: {},
          }}
          className="relative max-w-3xl"
        >
          {/* Logo block */}
          <motion.div variants={fadeUp} className="flex flex-col items-center mb-6">
            <img
              src="/logo-full.png"
              alt="Project Kritagyata logo"
              className="w-56 md:w-72 h-auto object-contain"
            />
            <p
              className="font-serif text-xl md:text-2xl font-semibold tracking-wide mt-3"
              style={{ color: "hsl(36,30%,95%)" }}
            >
              Project Kritagyata
            </p>
            <p
              className="text-sm md:text-base font-medium mt-1 tracking-wide"
              style={{ color: "hsl(37,70%,65%)" }}
            >
              कृतज्ञता - Grateful hearts - filled with care
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 border"
            style={{
              backgroundColor: "hsl(345,45%,20%)",
              borderColor: "hsl(345,40%,30%)",
              color: "hsl(37,70%,65%)",
            }}
          >
            Youth-Led NGO · Est. 2019
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6"
            style={{ color: "hsl(36,30%,95%)" }}
            data-testid="hero-heading"
          >
            Giving Back with{" "}
            <span style={{ color: "hsl(37,70%,65%)" }}>Gratitude</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
            style={{ color: "hsl(36,20%,72%)" }}
          >
            Project Kritagyata is a youth-driven NGO committed to uplifting communities through education, healthcare, environmental action, and social welfare.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/our-work"
              className="px-8 py-3 rounded text-sm font-semibold tracking-wide transition-all duration-200 hover:brightness-110"
              style={{
                backgroundColor: "hsl(37,70%,58%)",
                color: "hsl(345,60%,14%)",
              }}
              data-testid="button-hero-our-work"
            >
              Explore Our Work
            </Link>
            <button
              onClick={() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 rounded border text-sm font-medium tracking-wide transition-all duration-200 hover:bg-[hsl(345,40%,22%)]"
              style={{
                borderColor: "hsl(37,55%,55%)",
                color: "hsl(37,70%,72%)",
              }}
              data-testid="button-hero-our-story"
            >
              Our Story ↓
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section
        className="border-b py-16 px-4"
        style={{
          backgroundColor: "hsl(36,30%,97%)",
          borderColor: "hsl(36,25%,88%)",
        }}
        data-testid="section-stats"
      >
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="font-serif text-3xl md:text-4xl text-center mb-12"
            style={{ color: "hsl(345,30%,15%)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Impact
          </motion.h2>
          <div className="grid grid-cols-3 gap-8">
            {statsLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-3">
                    <Skeleton className="h-12 w-24" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                ))
              : [
                  {
                    icon: Globe,
                    value: stats?.totalProjects ?? 0,
                    label: "Projects Completed",
                    color: "hsl(345,75%,28%)",
                  },
                  {
                    icon: Users,
                    value: "500+",
                    label: "Lives Touched",
                    color: "hsl(37,70%,50%)",
                  },
                  {
                    icon: Heart,
                    value: "70+",
                    label: "Active Volunteers",
                    color: "hsl(345,65%,35%)",
                  },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="flex flex-col items-center gap-2 text-center"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
                    <span
                      className="font-serif text-4xl md:text-5xl font-semibold"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </span>
                    <span className="text-sm tracking-wide" style={{ color: "hsl(345,15%,45%)" }}>
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4" data-testid="section-featured">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-serif text-3xl md:text-4xl mb-3"
              style={{ color: "hsl(345,30%,15%)" }}
            >
              Recent Initiatives
            </h2>
            <p className="text-sm" style={{ color: "hsl(345,15%,45%)" }}>
              A glimpse of the work we've been doing on the ground
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={`/our-work/${project.id}`} className="block group">
                  <div
                    className="rounded-2xl overflow-hidden shadow-md border transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1"
                    style={{
                      backgroundColor: "hsl(36,25%,99%)",
                      borderColor: "hsl(36,22%,90%)",
                    }}
                    data-testid={`project-card-${project.id}`}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: "hsl(37,70%,58%)",
                          color: "hsl(345,60%,14%)",
                        }}
                      >
                        {project.category}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3
                        className="font-serif text-lg font-semibold mb-2 leading-snug"
                        style={{ color: "hsl(345,30%,15%)" }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed line-clamp-2 mb-4" style={{ color: "hsl(345,15%,45%)" }}>
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between text-xs" style={{ color: "hsl(345,15%,50%)" }}>
                        <span>{project.year}</span>
                        <span>{project.beneficiaries.toLocaleString()} beneficiaries</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 px-8 py-3 rounded font-medium text-sm tracking-wide border transition-all duration-200"
              style={{
                borderColor: "hsl(345,60%,14%)",
                color: "hsl(345,60%,14%)",
              }}
            >
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section
        id="our-story"
        className="py-20 px-4"
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="section-our-story"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center">
              <img
                src="/nishtha.png"
                alt="Nishtha Bhatia, Founder of Project Kritagyata"
                className="w-56 h-72 object-cover object-top rounded-2xl shadow-2xl border-4"
                style={{ borderColor: "hsl(37,70%,58%)" }}
                data-testid="founder-photo"
              />
            </div>
            <div>
              <div
                className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: "hsl(37,70%,65%)" }}
              >
                Our Story
              </div>
              <h2
                className="font-serif text-3xl md:text-4xl font-semibold mb-6 leading-tight"
                style={{ color: "hsl(36,30%,95%)" }}
              >
                Born from Gratitude,<br />Built on Action
              </h2>
              <div className="space-y-4 text-sm leading-relaxed" style={{ color: "hsl(36,20%,72%)" }}>
                <p>
                  Growing up, Nishtha witnessed first-hand the inequalities that communities around her faced — children without access to quality education, families struggling for basic healthcare, and elderly members left without support. Rather than looking away, she chose to act.
                </p>
                <p>
                  In 2019, she founded Project Kritagyata — a name rooted in the Sanskrit word for gratitude. The belief was simple: if you have been fortunate enough to receive, the most meaningful thing you can do is give back.
                </p>
                <p>
                  What began as a small group of friends volunteering on weekends has grown into a movement of over 70 active volunteers, running impactful projects across healthcare, education, environment, and livelihood.
                </p>
              </div>
              <blockquote
                className="mt-8 pl-4 border-l-2 italic text-sm leading-relaxed"
                style={{
                  borderColor: "hsl(37,70%,58%)",
                  color: "hsl(36,20%,72%)",
                }}
              >
                "Gratitude is not just a feeling — it is a responsibility. When we acknowledge what we have been given, the only honest response is to give."
                <span
                  className="block mt-1 text-sm not-italic"
                  style={{ color: "hsl(36,15%,55%)" }}
                >
                  — Nishtha Bhatia, Founder
                </span>
              </blockquote>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 border-t"
        style={{
          backgroundColor: "hsl(36,30%,97%)",
          borderColor: "hsl(36,25%,88%)",
        }}
        data-testid="section-cta"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-serif text-3xl md:text-4xl mb-4"
              style={{ color: "hsl(345,30%,15%)" }}
            >
              Ready to Make a Difference?
            </h2>
            <p className="mb-8 text-sm leading-relaxed" style={{ color: "hsl(345,15%,45%)" }}>
              Whether you want to volunteer your time or support us financially, every act of giving shapes a better future.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScorLtLhXrCs-lU5G_D5fGcKuYwMyGMQ_DaUz8sEzSAPVOljQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded text-sm font-semibold tracking-wide transition-all duration-200 hover:brightness-110"
                style={{
                  backgroundColor: "hsl(345,60%,14%)",
                  color: "hsl(36,30%,95%)",
                }}
                data-testid="cta-join-us"
              >
                Join Our Team
              </a>
              <a
                href="https://www.instagram.com/projectkritagyata"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded border text-sm font-medium tracking-wide transition-all duration-200"
                style={{
                  borderColor: "hsl(345,60%,14%)",
                  color: "hsl(345,60%,14%)",
                }}
                data-testid="cta-instagram"
              >
                Follow on Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
