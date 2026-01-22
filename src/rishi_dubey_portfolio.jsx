import React, { useState, useEffect } from "react";
import { PROFILE } from "./data/profile";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import ProjectModal from "./components/ProjectModal";
import Footer from "./components/Footer";

export default function Portfolio() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("portfolio-dark");
    return saved ? JSON.parse(saved) : false;
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    localStorage.setItem("portfolio-dark", JSON.stringify(dark));
  }, [dark]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    alert("Email copied to clipboard!");
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = "hidden";
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${PROFILE.email}?subject=Contact from ${form.name}&body=${form.message}`;
    window.location.href = mailtoLink;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className={dark ? "dark" : ""}>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />
      
      <div className={`min-h-screen transition-colors duration-300 ${dark ? "bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-white" : "bg-gradient-to-br from-white via-blue-50 to-white text-gray-900"}`}>
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
            aria-label="Toggle mobile menu"
          >
            <div className="space-y-1.5 group-hover:scale-110 transition-transform">
              <div className="w-6 h-0.5 bg-white transition-all"></div>
              <div className="w-6 h-0.5 bg-white transition-all"></div>
              <div className="w-6 h-0.5 bg-white transition-all"></div>
            </div>
          </button>

          {/* Sidebar - Desktop & Mobile */}
          <aside className={`${
            mobileMenuOpen ? "fixed" : "hidden"
          } lg:static lg:block w-full lg:w-64 sticky top-8 h-fit rounded-2xl z-30 lg:z-0 ${
            mobileMenuOpen ? "bottom-20 right-6 w-80 max-h-96 overflow-y-auto" : ""
          }`}>
            <SideBar 
              profile={PROFILE} 
              onMobileMenuItemClick={() => setMobileMenuOpen(false)}
            />
          </aside>
          
          <main className="flex-1 max-w-4xl w-full">
            <Header dark={dark} setDark={setDark} profile={PROFILE} />
            
            <div className="mt-8 lg:mt-12 space-y-6 lg:space-y-8">
              <div className="animate-fadeInUp opacity-0 [animation:fadeInUp_0.6s_ease-out_0.1s_forwards]">
                <AboutSection profile={PROFILE} onCopyEmail={handleCopyEmail} />
              </div>
              <div className="animate-fadeInUp opacity-0 [animation:fadeInUp_0.6s_ease-out_0.2s_forwards]">
                <ProjectsSection projects={PROFILE.projects} onSelectProject={handleSelectProject} />
              </div>
              <div className="animate-fadeInUp opacity-0 [animation:fadeInUp_0.6s_ease-out_0.3s_forwards]">
                <ContactSection 
                  form={form} 
                  setForm={setForm} 
                  onSubmit={handleSubmitForm}
                  sent={sent}
                  email={PROFILE.email}
                />
              </div>
            </div>

            <Footer name={PROFILE.name} />
          </main>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeProjectModal} />
    </div>
  );
}
