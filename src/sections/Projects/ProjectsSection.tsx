/* Projects Section */
/* ========================================================================== */

import { useState, useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section, Heading } from '../../components/ui';
import { ProjectCard, ProjectDetailModal } from '../../components/projects';
import { projectsData } from '../../data';
import type { Project } from '../../data/types';
import { useSmoothScroll, Magnetic } from '../../components/motion';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectsSectionProps {
  onSeeMore: () => void;
}

export function ProjectsSection({ onSeeMore }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { stop, start } = useSmoothScroll();

  const homeFeaturedProjects = projectsData.featured.slice(0, 2);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 36,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    stop();
  };

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    start();
  }, [start]);

  return (
    <div ref={sectionRef}>
      <Section id="projects" aria-labelledby="projects-heading" variant="default">
        <Heading id="projects-heading" level={2} variant="section">
          Selected Projects
        </Heading>

        <div className="projects-list-horizontal">
          {homeFeaturedProjects.map((project) => (
            <Magnetic key={project.id} block strength={0.06} maxOffset={4}>
              <ProjectCard
                project={project}
                onSelect={handleProjectClick}
                layout="horizontal"
              />
            </Magnetic>
          ))}
        </div>

        <div className="projects-see-more-wrapper">
          <Magnetic strength={0.12} maxOffset={4}>
            <a
              href="/projects"
              className="btn btn-secondary btn-lg projects-see-more-btn"
              onClick={(e) => {
                e.preventDefault();
                onSeeMore();
              }}
            >
              see more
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
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </Magnetic>
        </div>

        <ProjectDetailModal
          project={selectedProject}
          isOpen={selectedProject !== null}
          onClose={handleCloseModal}
        />
      </Section>
    </div>
  );
}