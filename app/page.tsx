"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { EducationSection } from "@/components/education-section"
import { ExperienceSection } from "@/components/experience-section"
import { PublicationsSection } from "@/components/publications-section"
import { AppointmentSection } from "@/components/appointment-section"
import { GraduationCap, Briefcase, BookOpen, Calendar } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("about")

  const tabs = [
    { id: "about", label: "About", icon: null },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "publications", label: "Publications", icon: BookOpen },
    { id: "appointments", label: "Appointments", icon: Calendar },
  ]

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="lg:w-1/3 lg:max-w-md lg:min-h-screen lg:sticky lg:top-0 p-8 lg:p-12 flex flex-col">
        <HeroSection />

        {/* Navigation Tabs */}
        <nav className="mt-12 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center gap-3 group ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary border-l-4 border-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {Icon && (
                  <Icon
                    className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                      activeTab === tab.id ? "text-primary" : ""
                    }`}
                  />
                )}
                <span className="font-medium tracking-wide uppercase text-sm">{tab.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Social Links */}
        <div className="mt-auto pt-12 flex gap-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
            </svg>
          </a>
          <a href="mailto:contact@doctor.com" className="text-muted-foreground hover:text-primary transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:border-l border-border p-8 lg:p-16">
        <div className="max-w-4xl mx-auto">
          {activeTab === "about" && <AboutSection />}
          {activeTab === "education" && <EducationSection />}
          {activeTab === "experience" && <ExperienceSection />}
          {activeTab === "publications" && <PublicationsSection />}
          {activeTab === "appointments" && <AppointmentSection />}
        </div>
      </main>
    </div>
  )
}
