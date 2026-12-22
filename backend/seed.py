"""Idempotent database seed populated strictly from Heli Parmar's resume.

To edit portfolio content, update this file, delete backend/portfolio.db,
and restart the backend server.
"""
from __future__ import annotations

from database import SessionLocal, init_db
from models import Achievement, Education, Profile, Project, Skill, Tool
from serializers import dump_list


def seed_initial_data() -> None:
    init_db()
    db = SessionLocal()
    try:
        if db.query(Profile).first() is not None:
            return

        profile = Profile(
            full_name="Heli Parmar",
            hero_headline="Welcome to Heli's Portfolio",
            status_badge="Final-Year B.E. CSE · 9.52 CGPA",
            location="Gujarat, India",
            about_summary=(
                "Final-year B.E. Computer Science Engineering student with a 9.52 CGPA and hands-on experience "
                "building end-to-end applications involving backend development, database management, and user "
                "interfaces. Skilled in Java, Python, SQL, and web technologies, with an interest in applying AI "
                "tools and analytical thinking to understand challenges, improve workflows, and build practical "
                "technology-driven solutions."
            ),
            about_highlights_json=dump_list([
                "Exploring generative AI tools for research, coding assistance, and problem-solving.",
                "Practicing prompt engineering to generate, refine, and evaluate AI outputs.",
                "Exploring AI-driven workflow automation and practical business applications.",
            ]),
            strengths_json=dump_list([
                "Analytical Thinking",
                "Problem Solving",
                "Adaptability",
                "Quick Learning",
                "Communication",
                "Collaboration",
                "Ownership",
            ]),
            languages_json=dump_list([
                "English (Fluent)",
                "Hindi (Fluent)",
                "Gujarati (Fluent)",
            ]),
            email="heli080705@gmail.com",
            phone="+919662554208",
            phone_display="+91-9662554208",
            linkedin_url="https://www.linkedin.com/in/heli-parmar-78572b291",
            github_url="https://github.com/Heli087",
        )
        db.add(profile)

        # Education (strictly from resume)
        db.add_all([
            Education(
                degree="B.E. in Computer Science Engineering",
                institution="New L.J. Institute of Engineering and Technology",
                university="Gujarat Technological University (GTU)",
                duration="Expected Graduation: 2027",
                score_label="Overall CGPA",
                score_value="9.52 / 10",
                highlights_json=dump_list([
                    "Final-year undergraduate focused on core computer science, full-stack development, and practical AI tooling.",
                ]),
                sort_order=1,
            ),
            Education(
                degree="H.S.C. (Science)",
                institution="Shree Narayan Guru Vidhyalaya",
                university="",
                duration="",
                score_label="",
                score_value="",
                highlights_json=dump_list([]),
                sort_order=2,
            ),
        ])

        # Skills (strictly from resume — no fabricated percentages)
        skills_seed = [
            ("Java", "Programming Languages", "", 1),
            ("Python", "Programming Languages", "", 2),
            ("C", "Programming Languages", "", 3),
            ("HTML", "Web Development", "", 1),
            ("CSS", "Web Development", "", 2),
            ("JavaScript", "Web Development", "", 3),
            ("Bootstrap", "Web Development", "", 4),
            ("SQL", "Database Management", "", 1),
            ("MySQL", "Database Management", "", 2),
            ("Object-Oriented Programming", "Core Computer Science", "", 1),
            ("Data Structures", "Core Computer Science", "", 2),
            ("DBMS", "Core Computer Science", "", 3),
            ("Operating Systems", "Core Computer Science", "", 4),
            ("Virtual Machines", "Core Computer Science", "", 5),
            ("Problem Solving", "Core Computer Science", "", 6),
            ("AI & ML Fundamentals", "AI & Machine Learning (Conceptual)", "Supervised vs. unsupervised learning, common ML algorithms, model training & evaluation", 1),
            ("Prompt Engineering", "AI & Machine Learning (Conceptual)", "Generating, refining, and evaluating AI outputs for problem-solving", 2),
            ("NumPy", "Data Science Libraries (Foundational)", "Understanding core purpose and array concepts", 1),
            ("Pandas", "Data Science Libraries (Foundational)", "Understanding core purpose and dataframe concepts", 2),
            ("Matplotlib", "Data Science Libraries (Foundational)", "Understanding core purpose and data visualization concepts", 3),
        ]
        for name, cat, note, order in skills_seed:
            db.add(Skill(name=name, category=cat, context_note=note, sort_order=order))

        # Tools & Technologies
        tools_seed = [
            ("Git", "Version Control", "Source tracking and collaborative workflows", "git", 1),
            ("GitHub", "Version Control", "Repository hosting and code portfolio", "github", 2),
            ("VS Code", "Development Environment", "Primary code editor for web and Python development", "code", 1),
            ("Mermaid", "Documentation & Diagramming", "Text-based flowcharts and technical diagrams", "diagram", 2),
            ("Google Firebase", "Cloud & Backend Platforms", "Backend-as-a-service and cloud tooling", "cloud", 1),
            ("Java Servlets", "Backend Runtime & Web Stack", "Server-side request and workflow handling", "server", 2),
            ("ChatGPT", "AI Tools & Assistants", "Research, coding assistance, and prompt exploration", "sparkles", 1),
            ("Google Gemini", "AI Tools & Assistants", "Problem-solving, ideation, and development workflows", "sparkles", 2),
            ("Claude", "AI Tools & Assistants", "Code refinement, analysis, and documentation", "sparkles", 3),
            ("Antigravity", "AI Tools & Assistants", "Agentic AI-assisted software development", "sparkles", 4),
        ]
        for name, cat, desc, icon_key, order in tools_seed:
            db.add(Tool(name=name, category=cat, description=desc, icon_key=icon_key, sort_order=order))

        # Projects (Expense Tracker moved cleanly alongside other projects)
        db.add_all([
            Project(
                title="Expense Tracker",
                subtitle="Full-Stack Web Application",
                project_type="Full-Stack Project",
                short_description=(
                    "Full-stack expense tracking web application supporting expense categorization and "
                    "financial-year-wise tracking for organized record management."
                ),
                full_description=(
                    "Built as a full-stack expense tracking web application using AI-assisted development across "
                    "the frontend, backend, and database. Java Servlets handle HTTP requests and core application "
                    "workflows, while a relational MySQL database stores expenses, transactions, categories, and "
                    "financial years."
                ),
                features_json=dump_list([
                    "Java Servlets backend handling core requests and application workflows",
                    "MySQL database storing expenses, transactions, categories, and financial years",
                    "Responsive user interface built with HTML, CSS, JavaScript, and Bootstrap",
                    "Expense categorization and financial-year-wise record tracking for easier retrieval",
                ]),
                technologies_json=dump_list([
                    "Java Servlets",
                    "MySQL",
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Bootstrap",
                ]),
                image_path="",
                github_url="",
                live_url="",
                is_featured=True,
                sort_order=1,
            ),
            Project(
                title="Spotify Clone",
                subtitle="Responsive Music-Streaming Interface",
                project_type="Web Project",
                short_description=(
                    "A music-streaming web interface built with HTML and CSS, focused on clean page layout, "
                    "visual structure, and responsive design."
                ),
                full_description=(
                    "Frontend project recreating the core layout and visual hierarchy of a music-streaming "
                    "interface using semantic HTML and CSS, with emphasis on layout composition and responsive "
                    "presentation across screen sizes."
                ),
                features_json=dump_list([
                    "Structured music-streaming page layout using semantic HTML",
                    "Responsive styling built with CSS for clean viewing across screen sizes",
                ]),
                technologies_json=dump_list(["HTML", "CSS"]),
                image_path="",
                github_url="",
                live_url="",
                is_featured=False,
                sort_order=2,
            ),
            Project(
                title="Equity-Ease",
                subtitle="Stock Market Web App",
                project_type="Web Project",
                short_description=(
                    "A web application presenting stock market information in a clear, organized layout to make "
                    "financial data easier to find and understand."
                ),
                full_description=(
                    "Web application designed to present stock market information in a clear, structured interface "
                    "so users can locate and understand financial information more easily."
                ),
                features_json=dump_list([
                    "Clear, organized layout tailored for stock market information",
                    "Interface focused on making financial details easier to browse and understand",
                ]),
                technologies_json=dump_list(["Web Application"]),
                image_path="",
                github_url="",
                live_url="",
                is_featured=True,
                sort_order=3,
            ),
        ])

        # Certifications & Achievements (strictly from resume)
        db.add_all([
            Achievement(
                title="Gen AI Exchange Hackathon 2025",
                issuer="Google Cloud, powered by Hack2skill",
                category="Hackathon",
                date_label="Jan 2026",
                description=(
                    "Certificate of Participation. Contributed a prototype submission under the problem statement "
                    "\"Generative AI for Demystifying Legal Documents\"."
                ),
                credential_url="",
                sort_order=1,
            ),
            Achievement(
                title="Introduction to Python",
                issuer="Coursera",
                category="Certification",
                date_label="",
                description="Foundational certification covering core Python programming concepts.",
                credential_url="",
                sort_order=2,
            ),
        ])

        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    seed_initial_data()
    print("Seed completed successfully.")
