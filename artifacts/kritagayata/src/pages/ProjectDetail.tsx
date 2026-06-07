import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Users, Calendar, ArrowLeft, Tag } from "lucide-react";
import { useGetProject } from "@workspace/api-client-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const projectId = Number(id);

  const { data: project, isLoading, isError } = useGetProject(projectId);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "hsl(36,30%,97%)" }}>
      <Navbar />

      <div className="flex-1 pt-20">
        {isLoading ? (
          <div className="max-w-4xl mx-auto px-4 py-16">
            <Skeleton className="h-8 w-40 mb-8" />
            <Skeleton className="h-[420px] w-full rounded-2xl mb-10" />
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-5/6 mb-2" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        ) : isError || !project ? (
          <div className="max-w-4xl mx-auto px-4 py-24 text-center">
            <h2 className="font-serif text-3xl mb-4" style={{ color: "hsl(345,30%,15%)" }}>
              Project not found
            </h2>
            <p className="mb-8" style={{ color: "hsl(345,15%,45%)" }}>
              We couldn't find that project. It may have been removed.
            </p>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded font-medium text-sm"
              style={{
                backgroundColor: "hsl(345,60%,14%)",
                color: "hsl(36,30%,95%)",
              }}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Our Work
            </Link>
          </div>
        ) : (
          <>
            {/* Hero image */}
            <div className="relative h-[420px] w-full overflow-hidden" data-testid="project-hero">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 px-6 py-8 max-w-4xl mx-auto">
                <div
                  className="inline-flex px-3 py-1 rounded-full text-xs font-medium mb-3"
                  style={{
                    backgroundColor: "hsl(37,70%,58%)",
                    color: "hsl(345,60%,14%)",
                  }}
                >
                  {project.category}
                </div>
                <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight" data-testid="project-title">
                  {project.title}
                </h1>
              </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-12">
              {/* Back link */}
              <Link
                href="/our-work"
                className="inline-flex items-center gap-2 text-sm mb-10 hover:opacity-70 transition-opacity"
                style={{ color: "hsl(345,60%,14%)" }}
                data-testid="back-link"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Our Work
              </Link>

              {/* Meta */}
              <motion.div
                className="flex flex-wrap gap-6 mb-10 p-5 rounded-2xl border"
                style={{
                  backgroundColor: "hsl(36,25%,99%)",
                  borderColor: "hsl(36,22%,90%)",
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {project.location && (
                  <div className="flex items-center gap-2 text-sm" style={{ color: "hsl(345,15%,40%)" }}>
                    <MapPin className="w-4 h-4" style={{ color: "hsl(37,70%,50%)" }} />
                    {project.location}
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm" style={{ color: "hsl(345,15%,40%)" }}>
                  <Users className="w-4 h-4" style={{ color: "hsl(37,70%,50%)" }} />
                  {project.beneficiaries.toLocaleString()} beneficiaries
                </div>
                <div className="flex items-center gap-2 text-sm" style={{ color: "hsl(345,15%,40%)" }}>
                  <Calendar className="w-4 h-4" style={{ color: "hsl(37,70%,50%)" }} />
                  {project.year}
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                <h2
                  className="font-serif text-2xl font-semibold mb-5"
                  style={{ color: "hsl(345,30%,15%)" }}
                >
                  About this initiative
                </h2>
                {project.longDescription ? (
                  <div
                    className="prose prose-sm max-w-none"
                    style={{ color: "hsl(345,20%,30%)" }}
                  >
                    {project.longDescription.split("\n\n").map((para, i) => (
                      <p key={i} className="mb-4 leading-relaxed text-base">
                        {para}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-base leading-relaxed" style={{ color: "hsl(345,20%,30%)" }}>
                    {project.description}
                  </p>
                )}
              </motion.div>

              {/* Tags */}
              {project.tags && project.tags.length > 0 && (
                <motion.div
                  className="mt-10 flex flex-wrap gap-2 items-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <Tag className="w-4 h-4" style={{ color: "hsl(345,15%,45%)" }} />
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: "hsl(36,40%,92%)",
                        color: "hsl(345,30%,25%)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>
              )}

              {/* CTA */}
              <motion.div
                className="mt-14 p-8 rounded-2xl text-center"
                style={{ backgroundColor: "hsl(345,60%,14%)" }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                <h3
                  className="font-serif text-xl font-semibold mb-2"
                  style={{ color: "hsl(36,30%,95%)" }}
                >
                  Want to support our work?
                </h3>
                <p className="text-sm mb-6" style={{ color: "hsl(36,20%,72%)" }}>
                  Join us as a volunteer or contribute to our cause.
                </p>
                <Link
                  href="/join-us"
                  className="inline-flex items-center px-7 py-2.5 rounded font-medium text-sm transition-all hover:brightness-110"
                  style={{
                    backgroundColor: "hsl(37,70%,58%)",
                    color: "hsl(345,60%,14%)",
                  }}
                  data-testid="project-join-us-cta"
                >
                  Join Us →
                </Link>
              </motion.div>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
