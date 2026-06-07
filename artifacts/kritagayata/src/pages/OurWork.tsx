import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Users, Calendar } from "lucide-react";
import { useListProjects } from "@workspace/api-client-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

const ALL = "All";

export default function OurWork() {
  const { data: projects, isLoading } = useListProjects();
  const [activeCategory, setActiveCategory] = useState(ALL);

  const categories = [
    ALL,
    ...Array.from(new Set((projects ?? []).map((p) => p.category))).sort(),
  ];

  const filtered =
    activeCategory === ALL
      ? (projects ?? [])
      : (projects ?? []).filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "hsl(36,30%,97%)" }}>
      <Navbar />

      {/* Header */}
      <section
        className="pt-32 pb-16 px-4 text-center"
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="section-our-work-header"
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
            What We Do
          </div>
          <h1
            className="font-serif text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "hsl(36,30%,95%)" }}
          >
            Our Work
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "hsl(36,20%,72%)" }}>
            From health camps and food drives to skill workshops and tree plantation — every project is a step towards a more equitable world.
          </p>
        </motion.div>
      </section>

      {/* Filters */}
      <div
        className="sticky top-16 z-30 border-b py-4 px-4"
        style={{
          backgroundColor: "hsl(36,30%,97%)",
          borderColor: "hsl(36,25%,88%)",
        }}
      >
        <div className="max-w-6xl mx-auto flex gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
              style={
                activeCategory === cat
                  ? {
                      backgroundColor: "hsl(345,60%,14%)",
                      color: "hsl(36,30%,95%)",
                    }
                  : {
                      backgroundColor: "hsl(36,25%,93%)",
                      color: "hsl(345,30%,30%)",
                    }
              }
              data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <section className="flex-1 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border" style={{ borderColor: "hsl(36,22%,90%)" }}>
                  <Skeleton className="h-52 w-full" />
                  <div className="p-5 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Link href={`/our-work/${project.id}`} className="block group">
                    <div
                      className="rounded-2xl overflow-hidden shadow-sm border transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 h-full flex flex-col"
                      style={{
                        backgroundColor: "hsl(36,25%,99%)",
                        borderColor: "hsl(36,22%,90%)",
                      }}
                      data-testid={`project-card-${project.id}`}
                    >
                      <div className="relative h-48 overflow-hidden flex-shrink-0">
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
                      <div className="p-5 flex flex-col flex-1">
                        <h3
                          className="font-serif text-lg font-semibold mb-2 leading-snug"
                          style={{ color: "hsl(345,30%,15%)" }}
                        >
                          {project.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed line-clamp-2 mb-4 flex-1"
                          style={{ color: "hsl(345,15%,45%)" }}
                        >
                          {project.description}
                        </p>
                        <div
                          className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-auto pt-3 border-t"
                          style={{
                            color: "hsl(345,15%,50%)",
                            borderColor: "hsl(36,22%,90%)",
                          }}
                        >
                          {project.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {project.location}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" /> {project.beneficiaries.toLocaleString()} beneficiaries
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {project.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
