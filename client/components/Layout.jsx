import AnimatedBackground from "./AnimatedBackground.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen relative bg-[#030108] text-[#f1f5f9]">
      {/* ── WebGL DarkVeil & Violet Ambient Radiance Background ── */}
      <AnimatedBackground />

      {/* ── Top Navbar ── */}
      <Navbar />

      {/* ── Main Content Container (Original Netlify Spec) ── */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}
