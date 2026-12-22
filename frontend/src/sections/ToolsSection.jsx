import Reveal from '../components/Reveal';
import { getToolIcon } from '../components/Icons';

export default function ToolsSection({ tools }) {
  const grouped = tools.reduce((acc, tool) => {
    const key = tool.category || 'Other Tools';
    if (!acc[key]) acc[key] = [];
    acc[key].push(tool);
    return acc;
  }, {});

  const categories = Object.entries(grouped);

  return (
    <section id="tools" className="portfolio-section section-alt" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <header className="section-header">
            <div className="section-eyebrow">Tools &amp; Technologies</div>
            <h2 className="section-title">Development Workspace &amp; Platforms</h2>
            <p className="section-subtitle">
              The editors, version-control systems, backend platforms, diagramming utilities, and AI assistants I use in day-to-day building and learning.
            </p>
          </header>
        </Reveal>

        <div className="tools-groups">
          {categories.map(([category, items], groupIdx) => (
            <Reveal key={category} delay={groupIdx * 60}>
              <div>
                <h3 className="tool-group-heading">{category}</h3>
                <div className="tools-grid">
                  {items.map((tool) => {
                    const Icon = getToolIcon(tool.icon_key);
                    return (
                      <article key={tool.id} className="tool-card">
                        <div className={`icon-tile ${groupIdx % 2 === 0 ? 'icon-tile-teal' : ''}`}>
                          <Icon />
                        </div>
                        <div>
                          <h4 className="tool-name">{tool.name}</h4>
                          {tool.description && <p className="tool-desc">{tool.description}</p>}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
