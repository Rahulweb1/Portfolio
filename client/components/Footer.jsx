export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-background/60 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-foreground/70">
        <p>© {new Date().getFullYear()} <span className="font-semibold">Rahul K</span>. Built with React & Tailwind. ✨</p>
      </div>
    </footer>
  );
}
