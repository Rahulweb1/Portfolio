export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#030712]/90 backdrop-blur-xl relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} <span className="font-semibold text-white">Rahul K</span>. Built with React, Tailwind CSS & Framer Motion. ✨</p>
      </div>
    </footer>
  );
}
