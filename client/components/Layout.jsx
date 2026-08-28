import AnimatedBackground from "./AnimatedBackground.jsx";
import Scene3D from "./Scene3D.jsx";
import ChapterNav from "./ChapterNav.jsx";
import SmoothScroll from "./SmoothScroll.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ children }) {
  return (
    <SmoothScroll>
      <div className="min-h-screen relative overflow-x-hidden">
        {/* WebGL DarkVeil GPU Shader Background */}
        <AnimatedBackground />

        {/* Interactive 3D Three.js WebGL Scene */}
        <Scene3D />

        {/* 3D Fixed Chapter Navigation Rail */}
        <ChapterNav />

        {/* Top Navbar */}
        <Navbar />

        {/* Main Content with 3D layers */}
        <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
