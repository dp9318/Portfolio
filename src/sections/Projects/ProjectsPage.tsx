import { useState, useCallback } from 'react';
import { Section, Heading } from '../../components/ui';
import { ProjectCard, ProjectDetailModal } from '../../components/projects';
import { projectsData } from '../../data';
import type { Project } from '../../data/types';
import { useSmoothScroll, Magnetic } from '../../components/motion';

export interface ProjectsPageProps {
  onBackHome: () => void;
}

/**
 * Dedicated /projects route displaying all featured and additional projects.
 */
export function ProjectsPage({ onBackHome }: ProjectsPageProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { stop, start } = useSmoothScroll();

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    stop();
  };

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    start();
  }, [start]);

  return (
    <Section id="all-projects" aria-labelledby="all-projects-heading" variant="default" className="projects-page-section">
      <div className="projects-page-header">
        <Magnetic strength={0.12} maxOffset={4}>
          <a
            href="/"
            className="btn btn-secondary btn-sm projects-back-btn"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Home
          </a>
        </Magnetic>
        <Heading id="all-projects-heading" level={1} variant="section">
          All Projects
        </Heading>
        <p className="projects-page-subtitle">
          Featured software systems, hardware-software integration, research prototypes, and data analytics work.
        </p>
      </div>

      <div className="projects-grid">
        {projectsData.featured.map((project) => (
          <Magnetic key={project.id} block strength={0.06} maxOffset={4}>
            <ProjectCard project={project} onSelect={handleProjectClick} layout="vertical" />
          </Magnetic>
        ))}
      </div>

      {projectsData.additional.length > 0 && (
        <div className="additional-projects-wrapper">
          <Heading level={2} variant="subsection">
            Additional Projects
          </Heading>
          <div className="projects-grid">
            {projectsData.additional.map((project) => (
              <Magnetic key={project.id} block strength={0.06} maxOffset={4}>
                <ProjectCard project={project} onSelect={handleProjectClick} layout="vertical" />
              </Magnetic>
            ))}
          </div>
        </div>
      )}

      <ProjectDetailModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={handleCloseModal}
      />
    </Section>
  );
}
