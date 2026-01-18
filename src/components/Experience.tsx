"use client";
import React from "react";
import { cvData } from "@/data/cv";
import { Briefcase, Calendar, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">Experience & Achievements</h2>
                    <div className="w-20 h-1 bg-blue-500 rounded-full" />
                </div>

                <div className="space-y-12">
                    {/* Internships */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <Briefcase className="text-blue-400" size={24} /> Internships
                        </h3>
                        <div className="relative border-l border-white/10 ml-3 space-y-8 pl-8 pb-4">
                            {cvData.internships.map((internship, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="relative"
                                >
                                    <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-blue-500 border-4 border-background" />
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                        <h4 className="text-lg font-bold">{internship.role}</h4>
                                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                                            <Calendar size={14} /> {internship.duration}
                                        </span>
                                    </div>
                                    <p className="text-blue-400 font-medium mb-3">{internship.company}</p>
                                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                        {internship.points.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Competitions / Key Projects acting as Experience */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <Trophy className="text-yellow-400" size={24} /> Key Achievements
                        </h3>
                        <div className="grid gap-6 md:grid-cols-2">
                            {/* Filtering for major projects/competitions from cvProjects */}
                            {cvData.projects.filter(p => p.context.includes("Gold Medal") || p.context.includes("Project")).slice(0, 2).map((project, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-xl bg-background border border-white/10 hover:border-yellow-500/30 transition-all"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <h4 className="text-lg font-bold">{project.title}</h4>
                                        {project.context.includes("Gold Medal") && <Trophy size={20} className="text-yellow-400" />}
                                    </div>
                                    <p className="text-sm text-yellow-500/80 mb-4">{project.context}</p>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        {project.points.slice(0, 2).map((pt, i) => (
                                            <li key={i} className="flex gap-2">
                                                <span className="min-w-[4px] h-[4px] mt-2 rounded-full bg-yellow-500/50" />
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
