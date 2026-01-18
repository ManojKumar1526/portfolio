
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="bg-background min-h-screen text-foreground selection:bg-blue-500/30">
            <Navbar />
            <Hero />
            <Education />
            <Experience />
            <Skills />
            {/* Projects is a Server Component, so we wrap it or just use it directly if this was a Server Page.
          But I marked this file 'use client' because of other components?
          Actually, Navbar, Hero, Education, Experience, Skills, Contact are client components (animations).
          Projects is a Server Component (async fetch).
          Next.js App Router allows Server Components in Server Pages.
          I CANNOT make `Home` a client component if I want to use async `Projects` inside it directly as a server component.
          
          CORRECTION: `Home` should be a Server Component (default in App Router).
          I should remove `"use client"` from `Home`.
          I need to make sure imported components that really need `use client` have it (they do).
          Projects needs to be imported. It's an async component.
      */}
            <Projects />
            <Contact />

            <footer className="py-8 text-center text-muted-foreground border-t border-white/5 text-sm bg-black/20">
                <p>© {new Date().getFullYear()} Manoj Kumar. Built with Next.js & Tailwind CSS.</p>
            </footer>
        </main>
    );
}
