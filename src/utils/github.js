// Fetch GitHub repository data
export const fetchGitHubRepo = async (owner, repo) => {
    try {
        const headers = {};
        // Add token if available in environment
        const token = import.meta.env.VITE_GITHUB_TOKEN;
        if (token) {
            headers.Authorization = `token ${token}`;
        }
        
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers });
        
        // Handle rate limiting gracefully
        if (response.status === 403) {
            console.warn(`Rate limited for ${owner}/${repo}. Using cached data.`);
            return null;
        }
        
        if (!response.ok) throw new Error('Failed to fetch repo data');
        const data = await response.json();
        return {
            stars: data.stargazers_count,
            forks: data.forks_count,
            language: data.language,
            description: data.description,
            url: data.html_url,
            topics: data.topics || [],
        };
    } catch (error) {
        console.error(`Error fetching ${owner}/${repo}:`, error);
        return null;
    }
};

// Fetch user stats
export const fetchGitHubUser = async (username) => {
    try {
        const headers = {};
        const token = import.meta.env.VITE_GITHUB_TOKEN;
        if (token) {
            headers.Authorization = `token ${token}`;
        }
        
        const response = await fetch(`https://api.github.com/users/${username}`, { headers });
        if (!response.ok) throw new Error('Failed to fetch user data');
        const data = await response.json();

        // Fetch repos to get total stars
        const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`, { headers });
        const repos = await reposResponse.json();

        const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

        return {
            repos: data.public_repos,
            followers: data.followers,
            stars: totalStars,
            avatar: data.avatar_url,
        };
    } catch (error) {
        console.error(`Error fetching user ${username}:`, error);
        return null;
    }
};

// Fetch multiple repos at once
export const fetchMultipleRepos = async (owner, repoNames) => {
    const promises = repoNames.map(name => fetchGitHubRepo(owner, name));
    const results = await Promise.all(promises);
    return results.filter(repo => repo !== null);
};
