import React from "react";
import { getGithubRepos } from "@/lib/github";
import { ExternalLink, Github, Star, GitFork } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default async function Projects() {
    const repos = await getGithubRepos();

    // Sort by update time specifically if API sort isn't perfect, but API sort=updated is usually good.
    // We can also prioritize "Featured" projects if we match them by name with CV data.

    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4">Projects & Open Source</h2>
                    <p className="text-muted-foreground">My latest work, automatically fetched from GitHub.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {repos.length > 0 ? (
                        repos.map((repo) => (
                            <div
                                key={repo.id}
                                className="group flex flex-col p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold truncate pr-4 text-blue-100 group-hover:text-blue-400 transition-colors">
                                        {repo.name}
                                    </h3>
                                    <div className="flex gap-3">
                                        <a
                                            href={repo.html_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-muted-foreground hover:text-white transition-colors"
                                        >
                                            <Github size={20} />
                                        </a>
                                        {repo.homepage && (
                                            <a
                                                href={repo.homepage}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-muted-foreground hover:text-white transition-colors"
                                            >
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-3">
                                    {repo.description || "No description provided."}
                                </p>

                                <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                                    <div className="flex items-center gap-4">
                                        {repo.language && (
                                            <span className="flex items-center gap-1">
                                                <span className="w-2 h-2 rounded-full bg-blue-500" />
                                                {repo.language}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1">
                                            <Star size={12} /> {repo.stargazers_count}
                                        </span>
                                    </div>
                                    <span>{formatDistanceToNow(new Date(repo.updated_at), { addSuffix: true })}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="col-span-full text-center text-muted-foreground">
                            Unable to load projects from GitHub right now. Please check back later.
                        </p>
                    )}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="https://github.com/ManojKumar1526?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-medium"
                    >
                        View all repositories <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
}
