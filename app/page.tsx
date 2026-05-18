import ProjectsSection from "./components/ProjectsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* Navbar placeholder */}
      <nav className="sticky top-0 z-50 bg-[#fafafa]/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-semibold text-gray-900 text-sm">Francis Dinh</span>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#projects" className="hover:text-gray-900 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      <ProjectsSection />
    </main>
  );
}
