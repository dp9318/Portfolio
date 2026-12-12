/* Education Section */
/* ========================================================================== */

import { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section, Heading, Card, CardContent } from '../../components/ui';
import { Magnetic } from '../../components/motion';
import { education } from '../../data';
import type { EducationEntry } from '../../data/types';

export function EducationSection() {
  const [showSchooling, setShowSchooling] = useState(false);

  const primaryEducation = education.filter((edu) => edu.portfolioPriority !== 'low');
  const schoolingEducation = education.filter((edu) => edu.portfolioPriority === 'low');
  const visibleEducation = showSchooling ? [...primaryEducation, ...schoolingEducation] : primaryEducation;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [showSchooling]);

  return (
    <Section id="education" aria-labelledby="education-heading" variant="default">
      <Heading id="education-heading" level={2} variant="section">
        Education
      </Heading>
      <div id="education-list" className="education-list">
        {visibleEducation.map((edu: EducationEntry) => (
          <Magnetic key={edu.id} block strength={0.06} maxOffset={4}>
            <Card
              className={`education-entry priority-${edu.portfolioPriority}`}
              variant="default"
            >
              <CardContent>
                <header className="entry-header">
                  <h3 className="entry-degree">{edu.degree}</h3>
                  <div className="entry-meta">
                    <span className="entry-institution">{edu.institution}</span>
                    <span className="entry-period">{edu.period}</span>
                  </div>
                </header>
                {edu.location && <p className="entry-location">{edu.location}</p>}
              </CardContent>
            </Card>
          </Magnetic>
        ))}
      </div>

      {schoolingEducation.length > 0 && (
        <div className="section-toggle-wrapper">
          <Magnetic strength={0.12} maxOffset={4}>
            <button
              type="button"
              className="btn btn-secondary section-toggle-btn"
              onClick={() => setShowSchooling((prev) => !prev)}
              aria-expanded={showSchooling}
              aria-controls="education-list"
            >
              <span>{showSchooling ? 'show less' : 'load more'}</span>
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
                className={`toggle-chevron ${showSchooling ? 'is-open' : ''}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </Magnetic>
        </div>
      )}
    </Section>
  );
}