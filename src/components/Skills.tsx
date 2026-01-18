"use client";
import React from "react";
import { cvData } from "@/data/cv";
import { motion } from "framer-motion";

export default function Skills() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="py-20 relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Technical Proficiency</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        A comprehensive overview of my technical skills and tools I use to build scalable solutions.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* Languages */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-center mb-6 text-blue-400">Languages</h3>
                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="flex flex-wrap justify-center gap-3"
                        >
                            {cvData.skills.languages.map((skill) => (
                                <motion.span
                                    key={skill}
                                    variants={item}
                                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>

                    {/* Web Development */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-center mb-6 text-purple-400">Web Development</h3>
                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="flex flex-wrap justify-center gap-3"
                        >
                            {cvData.skills.web.map((skill) => (
                                <motion.span
                                    key={skill}
                                    variants={item}
                                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>

                    {/* Tools */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-center mb-6 text-green-400">Tools & Platforms</h3>
                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="flex flex-wrap justify-center gap-3"
                        >
                            {cvData.skills.tools.map((skill) => (
                                <motion.span
                                    key={skill}
                                    variants={item}
                                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-green-500/50 hover:bg-green-500/10 transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
