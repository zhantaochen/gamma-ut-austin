// News data for the research group website
// Add new news items at the top of the array for automatic chronological ordering

const newsData = [
    {
        date: "December 23, 2026",
        title: "New preprint released!",
        content: "<strong>Ab initio learning of electronic ground states and responses</strong> <a href='https://arxiv.org/abs/2612.34181v1' target='_blank' rel='noopener noreferrer'>(arXiv:2612.34181)</a> introduces Implicit Neural Electronic Structure (INES), a framework that learns electronic ground states and first-order responses directly from the governing variational and perturbative equations, without DFT- or DFPT-generated labels. Congratulations to Tianyu (Tyler), Roy, Tong, and Zhantao!",
        isRecent: true
    },
    {
        date: "November 5, 2026",
        title: "New preprint released!",
        content: "<strong>Learning materials spectra across modalities and scales with structure-conditioned neural fields</strong> <a href='https://arxiv.org/abs/2611.01417v1' target='_blank' rel='noopener noreferrer'>(arXiv:2611.01417)</a> presents a neural-field framework that learns continuous spectroscopic response functions directly from atomic structures, from one-dimensional densities of states to multidimensional scattering functions. Congratulations to Tianyu (Tyler), Roy, and Zhantao!",
        isRecent: true
    },
    {
        date: "November 5, 2026",
        title: "Welcome Mehdi to GAMMA",
        content: "Mehdi joins GAMMA as an Undergraduate Research Assistant. He has robotics experience through Texas Aerial Robotics and Texas Humanoids, and is interested in robotic perception and localization, control systems, and autonomous laboratory systems. Welcome, Mehdi!",
        isRecent: true
    },
    {
        date: "October 1, 2026",
        title: "David won the Best Poster Award at TACCSTER 2026",
        content: "Congratulations to David on winning a Best Poster award at TACCSTER 2026! Well done, David! This is the first student award in our group, making it an especially meaningful milestone.",
        isRecent: true
    },
    {
        date: "August 24, 2026",
        title: "Two recent works published in Nature Machine Intelligence",
        content: "We are excited to share two recent works in Nature Machine Intelligence: <a href='https://www.nature.com/articles/s42256-026-01287-9' target='_blank' rel='noopener noreferrer'>an AI-based approach to scientific data compression</a> that preserves fine experimental details, featured in a <a href='https://www6.slac.stanford.edu/news/2026-08-24-slac-researchers-develop-ai-based-tool-compress-data-without-losing-detail' target='_blank' rel='noopener noreferrer'>SLAC news article</a>; and <a href='https://www.nature.com/articles/s42256-026-01261-5' target='_blank' rel='noopener noreferrer'><strong>An agentic artificially intelligent X-ray scientist</strong></a>, which demonstrates autonomous sample alignment at a synchrotron X-ray beamline and is featured in <a href='https://phys.org/news/2026-07-ai-agent-synchrotron-ray-experimental.html' target='_blank' rel='noopener noreferrer'>Phys.org</a>.",
        isRecent: true
    },
    {
        date: "August 13, 2026",
        title: "New preprint released!",
        content: "<strong>Observation Geometry for Uncertainty-Aware Hamiltonian Inference and Experimental Design in Quantum Magnets</strong> <a href='https://doi.org/10.48550/arXiv.2608.10350' target='_blank' rel='noopener noreferrer'>(arXiv:2608.10350)</a> introduces a framework for quantifying parameter uncertainty and guiding experimental design in quantum magnets using multimodal neutron scattering data. Congratulations to Roy, Venu, Tianyu (Tyler), and Zhantao!",
        isRecent: true
    },
    {
        date: "July 20, 2026",
        title: "Welcome Tong to GAMMA",
        content: "Welcome to GAMMA, Tong! We're excited to have you join the group. Tong's research spans experimental materials science, computational modeling, and AI, and he will lead our efforts in TMI's agentic AI and autonomous materials laboratories. Welcome aboard!",
        isRecent: true
    },
    {
        date: "July 18, 2026",
        title: "Welcome Venu to GAMMA",
        content: "A slightly overdue welcome! Venu has already been with the group for a while, but we're glad to finally have him on our website. Welcome to GAMMA, Venu!",
        isRecent: true
    },
    {
        date: "July 17, 2026",
        title: "Welcome Antony to GAMMA",
        content: "Antony joins GAMMA and will work on AI methods for materials synthesis. Welcome, Antony!",
        isRecent: true
    },
    {
        date: "July 17, 2026",
        title: "Welcome Jed to GAMMA",
        content: "Jed joins GAMMA and will work on agentic AI and robotics to automate materials experiments. We are excited to have Jed on board!",
        isRecent: true
    },
    {
        date: "Mar 3, 2026",
        title: "Welcome Tianyu to GAMMA",
        content: "Tianyu will join us in Summer 2026 as a PhD student, working on machine learning and agentic AI methods for computational materials. We are excited to have him on board!",
        isRecent: true
    },
    {
        date: "January 6, 2026",
        title: "New Members Join the GAMMA Group",
        content: "Welcome David, Ian, and Roy to the group! David and Ian will pursue their master's theses on agentic AI systems for autonomous laboratories, while Roy joins as an Undergraduate Research Assistant (URA) working on Bayesian methods for parameter inversion and experimental design for neutron scattering experiments.",
        isRecent: true
    },
    {
        date: "August 27, 2025",
        title: "Preprint Released: An Agentic Artificially Intelligent X-ray Scientist",
        content: "Our team has released a new preprint demonstrating the first AI agent capable of autonomously planning and executing X-ray scattering experiments on a real beamline at BL17-2, SSRL, SLAC! Read more here: <a href='https://doi.org/10.21203/rs.3.rs-7456716/v1' target='_blank' rel='noopener noreferrer'>https://doi.org/10.21203/rs.3.rs-7456716/v1</a>.",
        isRecent: false
    },
    {
        date: "May 29, 2025",
        title: "New Website Launch",
        content: "We are thrilled to launch our research group website! Thanks to the Claude Sonnet 4 :).",
        isRecent: false
    },
];

// Function to load recent news on homepage (shows first 3 items with length control)
function loadRecentNews() {
    const newsContainer = document.getElementById('recent-news-container');
    if (!newsContainer) return;

    const recentNews = newsData.slice(0, 3); // Get first 3 news items
    
    newsContainer.innerHTML = recentNews.map(news => {
        // Truncate content if too long (optional - you can remove this if you want full content)
        const maxLength = 150;
        let content = news.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        if (content.length > maxLength) {
            content = content.substring(0, maxLength) + '...';
        }
        
        return `
            <div class="news-item">
                <div class="news-date">${news.date}</div>
                <div class="news-content">
                    <strong>${news.title}:</strong> ${content}
                </div>
            </div>
        `;
    }).join('');
}

// Function to load all news on news page
function loadAllNews() {
    const newsContainer = document.getElementById('all-news-container');
    if (!newsContainer) return;

    newsContainer.innerHTML = newsData.map(news => `
        <div class="news-article">
            <div class="news-date">${news.date}</div>
            <h3>${news.title}</h3>
                <div class="news-content">
                    ${news.content}
                </div>
        </div>
    `).join('');
}

// Auto-load news when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadRecentNews();
    loadAllNews();
});