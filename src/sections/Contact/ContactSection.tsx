import { useState, useRef, useEffect } from 'react';
import { Section, Heading } from '../../components/ui';
import { Magnetic } from '../../components/motion';
import { profile } from '../../data';

type CopyKey = 'email' | 'linkedin' | 'github' | 'discord';

const LINKEDIN_URL = 'https://www.linkedin.com/in/dipankar-kumar-95bab1234';
const GITHUB_USERNAME = 'dp9318';

function CopyIcon({ copied }: { copied: boolean }) {
  return (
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
      className="contact-copy-icon"
    >
      {copied ? (
        <polyline points="20 6 9 17 4 12" />
      ) : (
        <>
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </>
      )}
    </svg>
  );
}

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const timerRef = useRef<number | null>(null);
  const discordHandle = profile.discordHandle || 'dp_9318';

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyToClipboard = async (key: CopyKey, value: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = value;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setCopiedKey(key);
      timerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
    } catch (err) {
      console.error(`Failed to copy ${key}:`, err);
    }
  };

  return (
    <Section id="contact" aria-labelledby="contact-heading" variant="sm">
      <Heading id="contact-heading" level={2} variant="section">
        Let's build something useful.
      </Heading>
      <p className="contact-subtext">
        For opportunities, collaboration, or a technical conversation, click any contact card below to copy details directly.
      </p>
      <div className="contact-links">
        <Magnetic strength={0.08} maxOffset={4}>
          <button
            type="button"
            className="contact-primary contact-primary-btn"
            onClick={() => copyToClipboard('email', profile.email)}
            aria-label={`Copy email address ${profile.email} to clipboard`}
            title="Click to copy email address"
          >
            <span className="contact-label contact-label-row" aria-live="polite">
              {copiedKey === 'email' ? 'Copied email!' : 'Email'}
              <CopyIcon copied={copiedKey === 'email'} />
            </span>
            <span className="contact-value">{profile.email}</span>
          </button>
        </Magnetic>

        <div className="contact-secondary">
          <Magnetic strength={0.12} maxOffset={4}>
            <button
              type="button"
              className="contact-link contact-copy-btn"
              onClick={() => copyToClipboard('linkedin', LINKEDIN_URL)}
              aria-label="Copy LinkedIn profile URL to clipboard"
              title="Click to copy LinkedIn profile URL"
            >
              <span aria-live="polite">
                {copiedKey === 'linkedin' ? 'Copied LinkedIn!' : 'LinkedIn'}
              </span>
              <CopyIcon copied={copiedKey === 'linkedin'} />
            </button>
          </Magnetic>

          <Magnetic strength={0.12} maxOffset={4}>
            <button
              type="button"
              className="contact-link contact-copy-btn"
              onClick={() => copyToClipboard('github', GITHUB_USERNAME)}
              aria-label={`Copy GitHub username ${GITHUB_USERNAME} to clipboard`}
              title="Click to copy GitHub username"
            >
              <span aria-live="polite">
                {copiedKey === 'github' ? 'Copied username!' : `GitHub: ${GITHUB_USERNAME}`}
              </span>
              <CopyIcon copied={copiedKey === 'github'} />
            </button>
          </Magnetic>

          <Magnetic strength={0.12} maxOffset={4}>
            <button
              type="button"
              className="contact-link contact-copy-btn"
              onClick={() => copyToClipboard('discord', discordHandle)}
              aria-label={`Copy Discord handle ${discordHandle} to clipboard`}
              title="Click to copy Discord handle"
            >
              <span aria-live="polite">
                {copiedKey === 'discord' ? 'Copied handle!' : `Discord: ${discordHandle}`}
              </span>
              <CopyIcon copied={copiedKey === 'discord'} />
            </button>
          </Magnetic>
        </div>
      </div>
    </Section>
  );
}