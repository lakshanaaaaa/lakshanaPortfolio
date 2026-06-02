import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="py-10 border-t"
      style={{
        backgroundColor: "#0A0A0A",
        borderColor: "rgba(255,255,255,0.06)",
      }}
      data-testid="footer"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
        <p
          className="flex items-center justify-center gap-2 text-sm"
          style={{ fontFamily: "'Inter', sans-serif", color: "#777777" }}
          data-testid="text-footer"
        >
          Crafted with
          <Heart className="w-3.5 h-3.5 fill-current" style={{ color: "#ffffff" }} />
          by Lakshana
        </p>
        <p
          className="text-xs mt-2"
          style={{ fontFamily: "'Inter', sans-serif", color: "#444444" }}
        >
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
