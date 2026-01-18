import axios from "axios";

export interface Repo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    homepage: string;
    topics: string[];
    language: string;
    stargazers_count: number;
    updated_at: string;
    fork: boolean;
}

export async function getGithubRepos(): Promise<Repo[]> {
    try {
        const response = await fetch("https://api.github.com/users/ManojKumar1526/repos?sort=updated&per_page=100", {
            next: { revalidate: 0 }, // No cache for real-time updates
            headers: {
                'Accept': 'application/vnd.github.v3+json',
            }
        });

        if (!response.ok) {
            console.error("Failed to fetch repos", response.statusText);
            return [];
        }

        const repos: Repo[] = await response.json();
        return repos.filter(repo => !repo.fork); // Filter out forked repos if desired, or keep them.
    } catch (error) {
        console.error("Error fetching GitHub repos:", error);
        return [];
    }
}
