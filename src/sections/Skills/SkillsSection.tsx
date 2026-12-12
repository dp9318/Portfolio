/* Skills Section */
/* ========================================================================== */

import { Section, Heading, Card, CardContent, Tag } from '../../components/ui';
import { Magnetic } from '../../components/motion';
import { skills } from '../../data';
import type { SkillGroup } from '../../data/types';

export function SkillsSection() {
  return (
    <Section id="skills" aria-labelledby="skills-heading" variant="default">
      <Heading id="skills-heading" level={2} variant="section">
        Skills & Capabilities
      </Heading>

      <div className="skills-grid">
        {skills.map((group: SkillGroup) => (
          <Magnetic key={group.category} block strength={0.06} maxOffset={4}>
            <Card className="skill-group" variant="default">
              <CardContent className="skill-group-content">
                <div className="skill-group-header">
                  <h3 className="skill-group-label">{group.label}</h3>
                  {group.note && (
                    <Tag variant="status-learning" size="sm" className="skill-group-note">
                      {group.note}
                    </Tag>
                  )}
                </div>
                <ul className="skill-list">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="skill-item">
                      <Magnetic strength={0.1} maxOffset={2.5}>
                        <Tag variant="default" size="md" className="skill-tag">
                          {skill.name}
                        </Tag>
                      </Magnetic>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Magnetic>
        ))}
      </div>

      <div className="skills-note mt-6">
        Skills reflect current, defensible capabilities rather than every technology I've encountered.
      </div>
    </Section>
  );
}