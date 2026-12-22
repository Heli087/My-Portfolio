import { useEffect, useRef } from 'react';
import { IconClose, IconExternal, IconGitHub } from './Icons';

export default function ProjectModal({ project, index = 0, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss for browsers without <dialog closedby="any"> support (e.g. Safari)
    const handleClick = (event) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };
    dialog.addEventListener('click', handleClick);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClick);
    };
  }, [onClose]);

  const variant = index % 3;

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      closedby="any"
      aria-labelledby="project-modal-title"
    >
      {project && (
        <div className="modal-scroll">
          <div className="modal-media">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
            >
              <IconClose width="18" height="18" />
            </button>
            {project.image_path ? (
              <img src={project.image_path} alt={`${project.title} preview screenshot`} />
            ) : (
              <div className={`project-cover-art variant-${variant}`}>
                <span className="cover-art-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="cover-art-title">{project.title}</span>
                <span className="cover-art-note">{project.subtitle || project.project_type}</span>
              </div>
            )}
          </div>

          <div className="modal-content">
            <span className="chip chip-gold">{project.project_type}</span>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
            {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}

            <p className="modal-desc">
              {project.full_description || project.short_description}
            </p>

            {project.features?.length > 0 && (
              <>
                <div className="modal-section-label">Key Highlights</div>
                <ul className="bullet-list">
                  {project.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </>
            )}

            {project.technologies?.length > 0 && (
              <>
                <div className="modal-section-label">Technologies</div>
                <div className="chip-cloud">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div className="modal-actions">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <IconGitHub width="16" height="16" />
                  View Repository
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <IconExternal width="16" height="16" />
                  Live Demo
                </a>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ marginLeft: 'auto' }}
                onClick={() => dialogRef.current?.close()}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
