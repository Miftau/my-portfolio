"use client";

import { useCallback, useEffect, useState } from "react";
import type { PageTab, ProjectItem } from "@/data/portfolio";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AboutSection from "./AboutSection";
import ResumeSection from "./ResumeSection";
import PortfolioSection from "./PortfolioSection";
import ContactSection from "./ContactSection";
import ProjectModal from "./ProjectModal";

const PAGES: PageTab[] = ["about", "portfolio", "resume", "contact"];

function pageFromHash(): PageTab {
  const hash = window.location.hash.slice(1);
  return PAGES.find((page) => page === hash) ?? "about";
}

export default function PortfolioApp() {
  const [activePage, setActivePage] = useState<PageTab>("about");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Pages live in the URL hash so they can be shared and the back button works.
  useEffect(() => {
    const syncPage = () => {
      setActivePage(pageFromHash());
      setActiveProject(null);
      window.scrollTo(0, 0);
    };
    if (window.location.hash) syncPage();
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <>
      <div className="layout">
        <Sidebar />

        <div className="content">
          <Navbar activePage={activePage} />

          <main>
            <AboutSection
              active={activePage === "about"}
              onOpenProject={setActiveProject}
            />
            <PortfolioSection
              active={activePage === "portfolio"}
              onOpenProject={setActiveProject}
            />
            <ResumeSection active={activePage === "resume"} />
            <ContactSection active={activePage === "contact"} />
          </main>
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={closeProject} />
    </>
  );
}
