import { Card, Tag } from '../../components/ui';
import type { Project } from '../../data/types';

import recallDoodle from '../../assets/images/sketch/recall-doodle.svg';
import aqiconicDoodle from '../../assets/images/sketch/aqiconic-doodle.svg';
import foodAnalyzerDoodle from '../../assets/images/sketch/food-analyzer-doodle.svg';
import gameSalesDoodle from '../../assets/images/sketch/game-sales-doodle.svg';
import epicCloneDoodle from '../../assets/images/sketch/epic-clone-doodle.svg';
import creditCardDoodle from '../../assets/images/sketch/credit-card-doodle.svg';

const projectDoodles: Record<string, string> = {
  'recall': recallDoodle,
  'aqiconic': aqiconicDoodle,
  'ai-food-analyzer': foodAnalyzerDoodle,
  'video-game-sales': gameSalesDoodle,
  'epic-games-clone': epicCloneDoodle,
  'credit-card-analysis': creditCardDoodle,
};

export interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  layout?: 'horizontal' | 'vertical';
}

function formatStatus(status: string): string {
  return status
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * Reusable paper-styled project card supporting vertical grid and horizontal split layouts.
 */
export function ProjectCard({ project, onSelect, layout = 'vertical' }: ProjectCardProps) {
  const layoutClass = layout === 'horizontal' ? 'project-card--horizontal' : '';
  const hasThumbnail = Boolean(project.thumbnail);
  const noThumbClass = !hasThumbnail && layout === 'horizontal' ? 'project-card--no-media' : '';

  return (
    <Card
      className={`project-card ${layoutClass} ${noThumbClass}`.trim()}
      hoverable
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for ${project.name}`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      {hasThumbnail && (
        <div className="project-card-image">
          <img
            src={project.thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            width={540}
            height={338}
          />
        </div>
      )}
      <div className="project-card-content">
        <div className="project-card-header-row">
          {projectDoodles[project.id] && (
            <img
              src={projectDoodles[project.id]}
              alt=""
              className="project-card-doodle"
              aria-hidden="true"
            />
          )}
          <div className="project-card-header-text">
            <span className="project-card-sublabel">{project.category.split('/')[0].trim()}</span>
            <h3 className="project-title">{project.name}</h3>
          </div>
        </div>
        <p className="project-description">{project.shortDescription}</p>
        <div className="project-meta">
          <Tag variant={`status-${project.status}` as any} size="sm">
            {formatStatus(project.status)}
          </Tag>
          {project.isCollaborative && (
            <Tag variant="info" size="sm">
              Collaborative
            </Tag>
          )}
          <Tag variant="default" size="sm">
            {project.category}
          </Tag>
        </div>
        <div className="project-tech">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-card-action">
          <span className="project-card-cta">
            View Details
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
        </div>
      </div>
    </Card>
  );
}
