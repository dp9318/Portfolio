/* Experience Section */
/* ========================================================================== */

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section, Heading, Card, CardContent } from '../../components/ui';
import { Magnetic } from '../../components/motion';
import { experience, achievements } from '../../data';
import type { ExperienceEntry } from '../../data/types';

const CommunityLeadership = lazy(() => import('./CommunityLeadership'));

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const [showLeadership, setShowLeadership] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const entries = gsap.utils.toArray<HTMLElement>('.experience-entry:not(.leadership-entry)');
      entries.forEach((entry) => {
        gsap.fromTo(
          entry,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: entry,
              start: 'top 87%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!showLeadership) return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [showLeadership]);

  return (
    <div ref={sectionRef}>
      <Section id="experience" aria-labelledby="experience-heading" variant="default">
        <Heading id="experience-heading" level={2} variant="section">
          Experience & Leadership
        </Heading>

        {/* Professional Experience */}
        <div className="experience-list" role="list" aria-label="Professional experience">
          {experience.map((entry: ExperienceEntry) => (
            <Magnetic key={entry.id} block strength={0.06} maxOffset={4}>
              <Card className="experience-entry" variant="default" role="listitem">
                <CardContent>
                  <header className="entry-header">
                    <h3 className="entry-role">{entry.role}</h3>
                    <div className="entry-meta">
                      <span className="entry-org">{entry.organization}</span>
                      <span className="entry-period">{entry.period}</span>
                      {entry.location && <span className="entry-location">{entry.location}</span>}
                    </div>
                  </header>
                  <ul className="entry-responsibilities">
                    {entry.responsibilities.map((resp: string, i: number) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Magnetic>
          ))}
        </div>

        {/* On-demand Community & Leadership Reveal */}
        <div className="section-toggle-wrapper">
          <Magnetic strength={0.12} maxOffset={4}>
            <button
              type="button"
              className="btn btn-secondary section-toggle-btn"
              onClick={() => setShowLeadership((prev) => !prev)}
              aria-expanded={showLeadership}
              aria-controls="community-leadership-panel"
            >
              <span>community and leadership</span>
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
                className={`toggle-chevron ${showLeadership ? 'is-open' : ''}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </Magnetic>
        </div>

        {showLeadership && (
          <Suspense fallback={<p className="lazy-loading-note">Loading community and leadership…</p>}>
            <CommunityLeadership />
          </Suspense>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="achievements-section">
            <Heading level={3} variant="subsection" className="achievements-heading">
              Achievements
            </Heading>
            <div className="achievements-grid" role="list" aria-label="Achievements">
              {achievements.map((achievement) => (
                <Magnetic key={achievement.id} block strength={0.06} maxOffset={4}>
                  <Card className="experience-entry achievement-entry" variant="default" role="listitem">
                    <CardContent>
                      <h4 className="achievement-title">{achievement.title}</h4>
                      <p className="achievement-description text-secondary">{achievement.description}</p>
                      <p className="achievement-period text-caption text-muted">{achievement.period}</p>
                    </CardContent>
                  </Card>
                </Magnetic>
              ))}
            </div>
          </div>
        )}
      </Section>
    </div>
  );
}