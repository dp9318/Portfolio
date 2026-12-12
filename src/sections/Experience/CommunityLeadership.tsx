import { Heading, Card, CardContent } from '../../components/ui';
import { Magnetic } from '../../components/motion';
import { leadership } from '../../data';
import type { LeadershipEntry } from '../../data/types';

/**
 * Lazily loaded Community & Leadership cards rendered on demand.
 */
export default function CommunityLeadership() {
  return (
    <div id="community-leadership-panel" className="leadership-section leadership-panel-reveal">
      <Heading level={3} variant="subsection" className="leadership-heading">
        Community &amp; Leadership
      </Heading>
      <div className="leadership-grid" role="list" aria-label="Leadership and community">
        {leadership.map((entry: LeadershipEntry) => (
          <Magnetic key={entry.id} block strength={0.06} maxOffset={4}>
            <Card className="experience-entry leadership-entry" variant="default" role="listitem">
              <CardContent>
                <header className="entry-header">
                  <h3 className="entry-role">{entry.role}</h3>
                  <div className="entry-meta">
                    <span className="entry-org">{entry.organization}</span>
                    <span className="entry-period">{entry.period}</span>
                  </div>
                </header>
                <p className="entry-description text-secondary">{entry.description}</p>
                <ul className="entry-responsibilities">
                  {entry.contributions.map((contrib: string, i: number) => (
                    <li key={i}>{contrib}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Magnetic>
        ))}
      </div>
    </div>
  );
}
