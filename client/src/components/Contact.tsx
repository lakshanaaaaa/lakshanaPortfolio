import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Mail, Linkedin, Github, Send, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "lakshanasampath916@gmail.com",
    href: "mailto:lakshanasampath916@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "lakshana-sampath",
    href: "https://www.linkedin.com/in/lakshana-sampath",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "lakshanaaaaa",
    href: "https://github.com/lakshanaaaaa",
  },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Message sent!",
          description: "Thank you for reaching out. I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast({
          title: "Error",
          description:
            data.errors?.[0]?.message || data.message || "Failed to send message",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
      ref={ref}
      data-testid="section-contact"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
            data-testid="text-contact-title"
          >
            Get In Touch
          </h2>
          <p
            className="text-base md:text-lg mb-6 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
          >
            Have a project in mind or want to collaborate? Let's build something
            great together.
          </p>
          <div
            className="w-16 h-[2px] rounded-full"
            style={{ backgroundColor: "#333333" }}
          />
        </motion.div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* ─── Contact Form ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl p-7 md:p-9"
            style={{
              backgroundColor: "#111111",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3
              className="text-lg font-semibold mb-6"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
            >
              Send me a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 focus:border-white/30"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#ffffff",
                  }}
                  data-testid="input-name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 focus:border-white/30"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#ffffff",
                  }}
                  data-testid="input-email"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                  style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 resize-none focus:border-white/30"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#ffffff",
                  }}
                  data-testid="input-message"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-white/5 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  backgroundColor: "#ffffff",
                  color: "#111111",
                }}
                data-testid="button-submit"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* ─── Contact Info ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl p-7 md:p-9 flex flex-col"
            style={{
              backgroundColor: "#111111",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3
              className="text-lg font-semibold mb-6"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
            >
              Contact Information
            </h3>

            <div className="space-y-4 flex-1">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      info.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group hover:bg-white/5 hover:-translate-y-0.5"
                    style={{ border: "1px solid rgba(255,255,255,0.05)" }}
                    data-testid={`link-contact-${info.label.toLowerCase()}`}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                    >
                      <Icon
                        className="w-5 h-5 transition-colors duration-300 group-hover:text-white"
                        style={{ color: "#9CA3AF" }}
                      />
                    </div>
                    <div>
                      <p
                        className="text-xs"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: "#666666",
                        }}
                      >
                        {info.label}
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: "#ffffff",
                        }}
                      >
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{ border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                >
                  <MapPin className="w-5 h-5" style={{ color: "#9CA3AF" }} />
                </div>
                <div>
                  <p
                    className="text-xs"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: "#666666",
                    }}
                  >
                    Location
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: "#ffffff",
                    }}
                  >
                    India
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8 p-5 rounded-xl"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif", color: "#777777" }}
              >
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of something impactful.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
