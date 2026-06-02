import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, ExternalLink, Calendar } from "lucide-react";

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

const certifications: Certification[] = [
  {
    id: 1,
    title: "AWS Academy Graduate – Cloud Foundations Training Badge",
    issuer: "AWS Academy",
    date: "Jan 2026",
    link: "https://www.credly.com/badges/example",
  },
  {
    id: 2,
    title: "Algorithms for Searching, Sorting, and Indexing",
    issuer: "University of Colorado Boulder",
    date: "Jan 2025",
    link: "https://coursera.org/verify/example",
  },
  {
    id: 3,
    title: "Build a Full Website Using WordPress",
    issuer: "Coursera",
    date: "Jan 2025",
    link: "https://coursera.org/verify/example",
  },
  {
    id: 4,
    title: "Using SQL String Functions to Clean Data",
    issuer: "Coursera",
    date: "Aug 2024",
    link: "https://coursera.org/verify/example",
  },
  {
    id: 5,
    title: "Preparing for Your Professional Cloud Architect Journey",
    issuer: "Google Cloud",
    date: "Jul 2024",
    link: "https://coursera.org/verify/example",
  },
  {
    id: 6,
    title: "Apply AI: Analyze Customer Reviews",
    issuer: "Cisco Networking Academy",
    date: "",
  },
  {
    id: 7,
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    date: "",
  },
  {
    id: 8,
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "",
  },
  {
    id: 9,
    title: "CCNA 1",
    issuer: "Cisco Networking Academy",
    date: "",
  },
  {
    id: 10,
    title: "CCNA 2",
    issuer: "Cisco Networking Academy",
    date: "",
  },
];

export function Certifications() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });
  const listRef = useRef(null);
  const isListInView = useInView(listRef, { once: true, margin: "-60px" });

  return (
    <section
      id="certifications"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
          >
            Certifications & Courses
          </h2>
          <p
            className="text-base md:text-lg mb-6 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
          >
            Professional certifications and courses that strengthen my technical
            foundation.
          </p>
          <div
            className="w-16 h-[2px] rounded-full"
            style={{ backgroundColor: "#333333" }}
          />
        </motion.div>

        {/* Certifications Stack */}
        <div ref={listRef} className="space-y-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30, rotateX: -5 }}
              animate={
                isListInView
                  ? { opacity: 1, y: 0, rotateX: 0 }
                  : {}
              }
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
              style={{ perspective: "800px" }}
            >
              {/* File card */}
              <div
                className="relative flex items-center gap-5 p-5 md:p-6 rounded-xl transition-all duration-400 hover:border-white/15 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-white/[0.02]"
                style={{
                  backgroundColor: "#111111",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {/* File icon */}
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                >
                  <FileText
                    className="w-5 h-5 transition-colors duration-300 group-hover:text-white"
                    style={{ color: "#666666" }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4
                    className="text-sm md:text-base font-semibold mb-1 truncate"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      color: "#ffffff",
                    }}
                  >
                    {cert.title}
                  </h4>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className="text-xs"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: "#9CA3AF",
                      }}
                    >
                      {cert.issuer}
                    </span>
                    <span
                      className="flex items-center gap-1 text-xs"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: "#555555",
                      }}
                    >
                      {cert.date && (
                        <>
                          <Calendar className="w-3 h-3" />
                          {cert.date}
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Link */}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-white/10"
                    style={{ color: "#9CA3AF" }}
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                {/* File tab decoration */}
                <div
                  className="absolute top-0 right-8 w-6 h-3 rounded-b-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
