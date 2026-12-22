import Reveal from '../components/Reveal';
import { getSkillCategoryIcon } from '../components/Icons';

export default function SkillsSection({ skills }) {
  const grouped = skills.reduce((acc, skill) => {
    const key = skill.category || 'Other Technical Skills';
    if (!acc[key]) acc[key] = [];
    acc[key].push(skill);
    return acc;
  }, {});

  const categories = Object.entries(grouped);

  return (
    <section id="skills" className="portfolio-section" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <header className="section-header">
            <div className="section-eyebrow">Technical Skills</div>
            <h2 className="section-title">Languages, Concepts &amp; Foundations</h2>
            <p className="section-subtitle">
              Core programming languages, web fundamentals, databases, and computer science concepts represented honestly without arbitrary percentages.
            </p>
          </header>
        </Reveal>

        <div className="skills-grid">
          {categories.map(([category, items], idx) => {
            const Icon = getSkillCategoryIcon(category);
            const notes = items.filter((s) => s.context_note);
            return (
              <Reveal key={category} delay={(idx % 3) * 70}>
                <article className="surface-card skill-category-card">
                  <div className="skill-cat-head">
                    <div className={`icon-tile ${idx % 2 === 1 ? 'icon-tile-teal' : ''}`}>
                      <Icon />
                    </div>
                    <div>
                      <h3 className="skill-cat-title">{category}</h3>
                      <span className="skill-cat-count">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                  </div>

                  <div className="skill-items">
                    {items.map((skill) => (
                      <span key={skill.id} className="skill-pill">
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  {notes.length > 0 && (
                    <div className="skill-notes">
                      {notes.map((n) => (
                        <p key={n.id} className="skill-note-line" style={{ margin: 0 }}>
                          <strong>{n.name}:</strong> {n.context_note}
                        </p>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
