"use client";
import React from "react";
import { cvData } from "@/data/cv";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">Education</h2>
                    <div className="w-20 h-1 bg-blue-500 rounded-full" />
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {cvData.education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                                <GraduationCap size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{edu.institute}</h3>
                            <p className="text-blue-400 font-medium mb-1">{edu.degree}</p>
                            <div className="flex justify-between items-center text-sm text-muted-foreground mt-4">
                                <span>{edu.year}</span>
                                <span className="px-2 py-1 rounded bg-white/10">{edu.score}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
