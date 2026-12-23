/* =====================================================
   PORTFOLIO CONTENT
   Edit this file to update sections and add new projects.
===================================================== */

const portfolioData = {
    hero: {
        name: "Brian Gathuru",
        surname: "Kuria",
        title: "Data Analytics | Data Migration | Insights",
        description: "I turn complex data into reliable insights, practical solutions, and business-ready decisions through analytics, visualization, and thoughtful technology implementation.",
        highlights: [
            { icon: "fa-chart-line", label: "Data Analysis" },
            { icon: "fa-database", label: "Data Migration" },
            { icon: "fa-bullseye", label: "Business Intelligence" }
        ]
    },
    about: {
        headingLine1: "Turning Data Into",
        headingLine2: "Decisions",
        paragraphs: [
            "I am a data-focused professional with strong interest in analytics, business intelligence, and data migration projects that improve data quality, reliability, and decision-making.",
            "My experience spans data analysis, reporting, visualization, process support, and working with structured data in practical business environments. I enjoy combining technical skills with clear communication to deliver solutions that are both useful and dependable.",
            "I am currently gaining hands-on experience in data migration and related operational support, while building a strong foundation in analytics, data quality, and modern data tools."
        ],
        highlights: [
            { title: "Current Focus", text: "Data migration support, validation, and reporting" },
            { title: "Strengths", text: "Analytical thinking, process discipline, and clear communication" },
            { title: "Interest", text: "Business intelligence, analytics, and practical tech solutions" }
        ]
    },
    experience: [
        {
            date: "Research & Development",
            org: "Kenya Re",
            role: "Research & Development Intern",
            description: "Contributed to research, market intelligence, monitoring and evaluation, forecasting, and analytical reporting within the reinsurance environment. This experience strengthened my foundation in structured analysis, evidence-based reporting, and problem-solving."
        },
        {
            date: "Data & Technology",
            org: "Acentria Group",
            role: "Data Migration Intern",
            description: "Supported data migration activities through data validation, quality checks, process documentation, and coordination with internal teams to ensure accurate, consistent, and reliable transfer of information. This role expanded my understanding of data quality, process discipline, and operational support in a professional technology setting."
        },
        {
            date: "Technology & Community",
            org: "K-Unity",
            role: "Volunteer / Community Technology Support",
            description: "Contributed to technology-related community initiatives by offering support, collaboration, and practical help in organizing and delivering digital and community-focused activities."
        },
        {
            date: "Sustainability & Outreach",
            org: "Greenloop",
            role: "Volunteer",
            description: "Participated in volunteer activities focused on sustainability, environmental awareness, and community engagement, strengthening my teamwork, communication, and service-driven mindset."
        }
    ],
    projects: [
        {
            title: "RMIP-DSS",
            category: "Data Analytics",
            description: "Reinsurance Market Intelligence Platform and Decision Support System designed to provide market insights, pricing analytics, portfolio analysis, and business intelligence.",
            tech: ["Python", "Streamlit", "Pandas", "Plotly", "SQL"],
            github: "#",
            link: "projects/rmip-dss.html",
            linkLabel: "View Case Study",
            icon: "fa-chart-line",
            featured: true
        },
        {
            title: "HealthConnect",
            category: "Web Application",
            description: "Online clinic appointment and teleconsultation platform connecting patients and healthcare professionals.",
            tech: ["React", "Node.js", "Express", "MongoDB"],
            github: "#",
            link: "projects/healthconnect.html",
            linkLabel: "View Case Study",
            icon: "fa-heart-pulse"
        },
        {
            title: "Kuria Farms Platform",
            category: "Agriculture Technology",
            description: "A modern agricultural website and digital platform showcasing farming activities, products, services, customer engagement, and farm information.",
            tech: ["Python", "Flask", "SQLite", "HTML", "CSS"],
            github: "#",
            link: "#",
            linkLabel: "View Project",
            icon: "fa-tractor"
        },
        {
            title: "AI Insurance Chatbot",
            category: "AI & Insurance",
            description: "An intelligent insurance assistant prototype designed to help users interact with insurance information through a conversational interface.",
            tech: ["Python", "Flask", "AI", "JavaScript"],
            github: "#",
            link: "#",
            linkLabel: "View Project",
            icon: "fa-robot"
        }
    ],
    skills: [
        {
            title: "Data & Analytics",
            icon: "fa-chart-column",
            items: ["Python", "Pandas", "NumPy", "SQL", "Statistics", "Data Cleaning", "Data Validation", "Excel"]
        },
        {
            title: "Visualization",
            icon: "fa-chart-pie",
            items: ["Power BI", "Plotly", "Matplotlib", "Dashboards", "KPI Reporting", "Reporting"]
        },
        {
            title: "Data Science",
            icon: "fa-brain",
            items: ["Machine Learning", "Predictive Analytics", "Statistical Analysis", "Model Evaluation", "Problem Solving"]
        },
        {
            title: "Development",
            icon: "fa-laptop-code",
            items: ["Flask", "laravel", "Streamlit", "HTML", "CSS", "JavaScript", "Git", "Documentation", "Process Support"]
        }
    ],
    contact: {
        email: "gathurubryan8@gmail.com",
        linkedin: "https://www.linkedin.com/in/bryan-gathuru-a911832b2",
        github: "https://github.com/gathuru-Brian"
    }
};

function renderPortfolio() {
    const heroName = document.getElementById("heroName");
    if (heroName) {
        heroName.innerHTML = `${portfolioData.hero.name} <span>${portfolioData.hero.surname}</span>`;
    }

    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) {
        heroTitle.textContent = portfolioData.hero.title;
    }

    const heroDescription = document.getElementById("heroDescription");
    if (heroDescription) {
        heroDescription.textContent = portfolioData.hero.description;
    }

    const heroHighlights = document.getElementById("heroHighlights");
    if (heroHighlights) {
        heroHighlights.innerHTML = portfolioData.hero.highlights.map(item => `
            <div class="highlight-pill">
                <i class="fas ${item.icon}"></i>
                <span>${item.label}</span>
            </div>
        `).join("");
    }

    const aboutParagraphs = document.getElementById("aboutParagraphs");
    if (aboutParagraphs) {
        aboutParagraphs.innerHTML = portfolioData.about.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("");
    }

    const aboutHighlights = document.getElementById("aboutHighlights");
    if (aboutHighlights) {
        aboutHighlights.innerHTML = portfolioData.about.highlights.map(item => `
            <div class="about-highlight">
                <strong>${item.title}</strong>
                <span>${item.text}</span>
            </div>
        `).join("");
    }

    const experienceTimeline = document.getElementById("experienceTimeline");
    if (experienceTimeline) {
        experienceTimeline.innerHTML = portfolioData.experience.map(item => `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <span class="timeline-date">${item.date}</span>
                    <h3>${item.org}</h3>
                    <h4>${item.role}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join("");
    }

    const projectsGrid = document.getElementById("projectsGrid");
    if (projectsGrid) {
        projectsGrid.innerHTML = portfolioData.projects.map(project => `
            <article class="project-card ${project.featured ? "featured" : ""}">
                <div class="project-image">
                    <div class="project-icon">
                        <i class="fas ${project.icon}"></i>
                    </div>
                    <span class="project-category">${project.category}</span>
                </div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="tech-stack">
                        ${project.tech.map(tech => `<span>${tech}</span>`).join("")}
                    </div>
                    <div class="project-links">
                        <a href="${project.github}" class="project-link">
                            <i class="fab fa-github"></i>
                            GitHub
                        </a>
                        <a href="${project.link}" class="project-link">
                            ${project.linkLabel}
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </article>
        `).join("");
    }

    const skillsGrid = document.getElementById("skillsGrid");
    if (skillsGrid) {
        skillsGrid.innerHTML = portfolioData.skills.map(skill => `
            <div class="skill-category">
                <div class="skill-title">
                    <i class="fas ${skill.icon}"></i>
                    <h3>${skill.title}</h3>
                </div>
                <div class="skill-list">
                    ${skill.items.map(item => `<span>${item}</span>`).join("")}
                </div>
            </div>
        `).join("");
    }

    const contactEmail = document.getElementById("contactEmail");
    if (contactEmail) {
        contactEmail.textContent = portfolioData.contact.email;
    }

    const contactEmailLink = document.querySelector(".contact-details a[href^='mailto:']") || document.getElementById("contactEmailLink");
    if (contactEmailLink) {
        contactEmailLink.href = `mailto:${portfolioData.contact.email}`;
    }

    const linkedinLink = document.querySelector(".contact-details a[href*='linkedin']") || document.getElementById("contactLinkedinLink");
    if (linkedinLink) {
        linkedinLink.href = portfolioData.contact.linkedin;
    }

    const githubLink = document.querySelector(".contact-details a[href*='github']") || document.getElementById("contactGithubLink");
    if (githubLink) {
        githubLink.href = portfolioData.contact.github;
    }

    const socialGithub = document.querySelector('.social-links a[aria-label="GitHub"]');
    if (socialGithub) {
        socialGithub.href = portfolioData.contact.github;
    }

    const socialLinkedin = document.querySelector('.social-links a[aria-label="LinkedIn"]');
    if (socialLinkedin) {
        socialLinkedin.href = portfolioData.contact.linkedin;
    }
}

if (typeof window !== "undefined") {
    window.addEventListener("DOMContentLoaded", renderPortfolio);
}
