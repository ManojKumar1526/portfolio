"use client";
import React from "react";
import { cvData } from "@/data/cv";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-sm text-blue-400 mb-6 backdrop-blur-sm">
                        Available for Internships
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                        Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">{cvData.name}</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
                        {cvData.title}. {cvData.about}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="#projects"
                            className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all"
                        >
                            View Projects
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="#contact"
                            className="flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-white/10 hover:bg-white/5 transition-all"
                        >
                            Contact Me
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-6 text-muted-foreground">
                        <a href={cvData.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <Github size={24} />
                        </a>
                        <a href={cvData.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <Linkedin size={24} />
                        </a>
                        <a href={`mailto:${cvData.email}`} className="hover:text-white transition-colors">
                            <Mail size={24} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
