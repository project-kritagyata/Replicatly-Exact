import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useListGalleryItems } from "@workspace/api-client-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Gallery() {
  const { data: items, isLoading } = useListGalleryItems();
  const [selected, setSelected] = useState<{
    id: number;
    imageUrl: string;
    caption: string;
  } | null>(null);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "hsl(36,30%,97%)" }}>
      <Navbar />

      {/* Header */}
      <section
        className="pt-32 pb-16 px-4 text-center"
        style={{ backgroundColor: "hsl(345,60%,14%)" }}
        data-testid="section-gallery-header"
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
            Moments that matter
          </div>
          <h1
            className="font-serif text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "hsl(36,30%,95%)" }}
          >
            Gallery
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "hsl(36,20%,72%)" }}>
            A visual journey through our initiatives — the faces, places, and moments that inspire us to keep going.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="flex-1 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="h-52 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {(items ?? []).map((item, i) => (
                <motion.div
                  key={item.id}
                  className="break-inside-avoid cursor-pointer group"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  onClick={() => setSelected(item)}
                  data-testid={`gallery-item-${item.id}`}
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={item.imageUrl}
                      alt={item.caption}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-3">
                      <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-snug">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.9)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            data-testid="gallery-lightbox"
          >
            <motion.div
              className="relative max-w-3xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                <X className="w-7 h-7" />
              </button>
              <img
                src={selected.imageUrl}
                alt={selected.caption}
                className="w-full rounded-xl object-contain max-h-[75vh]"
              />
              <p className="mt-4 text-center text-sm text-white/70">{selected.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
