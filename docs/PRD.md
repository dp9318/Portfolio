# Product Requirements Document (PRD)
## Personal Engineering Portfolio

**Project:** Portfolio Build — Learn What the Problem Needs  
**Document:** PRD  
**Version:** 2.8  
**Status:** Updated specification (Paper & Pencil V2.8 Refinements)  
**Date:** 1 December 2026

---

## 1. Product Overview

This project is a personal engineering portfolio for **Dipankar**, an MCA student and software engineering-focused developer.

The portfolio is not intended to present a perfect or highly specialized professional identity. Its purpose is to show how Dipankar learns, experiments, solves problems, builds software, and grows across technologies.

The central idea of the portfolio is:

> **I learn what the problem needs and build it.**

The website should communicate this philosophy through real projects, engineering decisions, current areas of exploration, and evidence of practical work.

The portfolio should feel like an **evolving engineering profile**, not a static resume converted into a website.

---

## 2. Problem Statement

Most developer portfolios focus heavily on technology lists, polished visuals, and generic claims such as "passionate developer" or "full-stack engineer." This can make portfolios look similar and can hide the actual way a person thinks and works.

This portfolio should solve a different problem:

**Give a visitor a clear understanding of what Dipankar can build, how he approaches problems, what he has actually worked on, and how his capabilities are evolving.**

The portfolio must prioritize credibility and substance over exaggeration.

---

## 3. Product Goals

### Primary Goals

1. **Communicate identity clearly**
   - Establish Dipankar as a software-engineering-focused developer.
   - Communicate the philosophy: "I learn what the problem needs and build it."

2. **Show real engineering work**
   - Present completed, ongoing, experimental, and learning projects honestly.
   - Explain the problem, approach, technology choices, challenges, and outcomes where appropriate.

3. **Demonstrate breadth without pretending to have mastery of everything**
   - Show experience across software development, data/analytics, desktop applications, AI/ML exploration, backend systems, and other relevant areas.
   - Clearly distinguish between established skills and technologies currently being learned or explored.

4. **Show engineering growth**
   - Make it possible for the portfolio to evolve as Dipankar learns new technologies and builds new projects.
   - The structure should support future additions without requiring a complete redesign.

5. **Create a strong professional presence**
   - Provide easy access to GitHub, LinkedIn, projects, resume, and other relevant professional links.
   - Make the most important information understandable within a short visit.

---

## 4. Non-Goals

The first version is **not** intended to:

- Pretend Dipankar is an expert in technologies he is still learning.
- Include every technology ever touched regardless of relevance.
- Become a social network, blog platform, or content-management system.
- Include unnecessary complex animations or visual effects simply to appear impressive.
- Recreate the resume word-for-word.
- Include fake metrics, fabricated achievements, or unsupported claims.
- Optimize for maximum technical complexity at the expense of clarity.

Future versions may expand the scope, but the initial release should remain focused.

---

## 5. Target Audience

### Primary Audience

**Recruiters and hiring managers** evaluating Dipankar for software engineering, software development, technical analyst, or related early-career roles.

They should be able to quickly understand:

- Who he is.
- What kind of work he does.
- What he has actually built.
- What technologies he can currently work with.
- How he thinks about engineering problems.
- Where he is heading.

### Secondary Audience

**Engineers, developers, technical collaborators, mentors, and peers** who may want to inspect projects, repositories, technical decisions, or experiments in more depth.

### Tertiary Audience

**Students and learners** who may discover the portfolio through projects or community work.

---

## 6. Core Product Principles

The portfolio must follow these principles:

### 6.1 Authenticity

Everything presented must be grounded in real work or clearly labeled as exploration, experimentation, or learning.

### 6.2 Evidence Over Claims

Whenever practical, demonstrate ability through projects, repositories, screenshots, technical details, and outcomes instead of relying on generic statements.

### 6.3 Problem-Solving Over Technology Collecting

Technology should be presented in the context of problems solved or systems built. A list of frameworks should not be the primary representation of skill.

### 6.4 Evolution Over Perfection

The portfolio should be designed as a living project. It is acceptable for some sections to communicate that work is ongoing.

### 6.5 Clarity Over Decoration

Visual design should support the content. Visitors should never have to fight the interface to understand the work.

### 6.6 Honest Skill Representation

Current capabilities, active learning, and past exposure should not be presented as equivalent levels of expertise.

---

## 7. Information Architecture

The initial portfolio should provide the following major areas.

### 7.1 Hero / Introduction

The landing area combines the introduction and concise background in a compact two-column layout:

- Left column: core tagline ("I learn what the problem needs and build it."), concise engineering summary, and primary calls to action (`View Projects`, `Contact Me`, `View Resume`, `GitHub`).
- Right column: clean hero portrait image inside its paper/pencil frame without overlaid text, badges, captions, or extra metadata elements.

### 7.2 About

Merged with the Hero introduction to keep initial vertical rhythm concise while preserving `#about` and `#intro` anchor targets.

### 7.3 Projects

Projects are the primary evidence of practical engineering ability.

- **Home Page Preview:** Displays **2** selected projects in a horizontal left-to-right split layout (project media on one side, summary/tags/CTA on the other) plus a paper-styled `"see more"` button navigating to `/projects`.
- **Dedicated Projects Page (`/projects`):** Displays the full set of featured and additional projects with interactive detail inspection.

Each project supports, where relevant:

- Project name.
- Short description.
- Problem being solved.
- Solution / what was built.
- Technology used.
- Dipankar's role and contribution.
- Current status.
- Engineering challenges or notable decisions.
- What was learned.
- Repository / live demo / additional links where available.

Projects should be clearly distinguishable by status, for example:

- Completed.
- Ongoing.
- Experimental.
- Learning / prototype.

The project presentation should not imply that all projects have the same maturity.

### 7.4 Skills / Capabilities

The portfolio should communicate skills in a way that is useful and defensible.

- Skills focus on currently defensible capabilities grouped into `Programming`, `Application Development`, and `Tools`.
- Items and cards in this section remain visually static without hover lift or highlight animations.
- The former `Working Strengths` subsection is omitted to keep the capabilities view focused and compact.

### 7.5 Experience & Leadership

This section includes:

- Professional experience entries (`Ekara Financials`, `Outlier AI`) and achievements (`Smart India Hackathon`) shown by default.
- Community & Leadership entries (`Catalyst Club`, `SKILLX Community`, `ENCRYPT`) gated behind a `"community and leadership"` button that lazily mounts and reveals the block on demand, keeping default page height compact.

Entries emphasize actual responsibilities and outcomes rather than inflated titles.

### 7.6 Education

- Displays **Masters** (`MCA — MANIT Bhopal`) and **Bachelors** (`B.Sc. (Hons.) Computer Science — University of Delhi`) by default.
- Includes a `"load more"` toggle button to reveal and hide schooling details (`Class XII`, `Class X`).
- Omits scores, percentages, CGPA, focus, and coursework/learnings fields from education entries.

### 7.7 Contact / Professional Links

- Email, GitHub username (`dp9318`), LinkedIn profile URL, and Discord handle (`dp_9318`) provide direct click-to-copy actions with visual confirmation feedback.
- LeetCode and HackerRank links are excluded from the Contact section.
- External GitHub/LinkedIn/Resume navigation links remain available elsewhere in the site (Hero / Navigation / Projects).

---

## 8. Project Presentation Requirements

Projects are the most important content type in the portfolio.

The project system should therefore be designed to scale as more projects are added.

A visitor should be able to understand a project at two levels:

### Level 1 — Quick Scan

A project card or summary should communicate:

- Name.
- What it does.
- Key technologies.
- Status.
- Link/action.

### Level 2 — Deeper Understanding

The visitor should be able to inspect more context when available, including:

- Problem.
- Architecture or approach.
- Important technical decisions.
- Challenges.
- Results.
- Lessons learned.
- Repository/demo.

The detailed view may be implemented as an expanded section, modal, dedicated page, or another appropriate mechanism depending on the approved design and architecture.

---

## 9. Functional Requirements

### FR-01 — Responsive Portfolio

The portfolio must work correctly across:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

No core information or functionality should depend on a specific screen size.

### FR-02 — Navigation

Visitors must be able to move between major sections and between `/` and `/projects` easily via the sticky top navigation bar (showing the `DP` monogram without `"Dipankar"` text) and mobile drawer.

### FR-03 — Project Exploration

Visitors must be able to inspect the 2 horizontal featured project previews on `/`, navigate via `"see more"` to `/projects` for the full project catalog, and open the accessible project detail modal.

### FR-04 — External Links

GitHub, LinkedIn, resume, demo, email, and other configured external links must work correctly.

### FR-05 — Content Scalability

Adding a new project or updating an existing project should require minimal structural changes to the application.

Content should be separated from presentation wherever practical.

### FR-06 — Visual Feedback

Interactive elements should communicate their state clearly through appropriate hover, focus, active, loading, or disabled states where applicable.

### FR-07 — Error / Missing Content Handling

Missing optional information such as a demo link should not break the layout or create dead interactive elements.

### FR-08 — Accessibility Basics

The application should support:

- Semantic HTML where applicable.
- Keyboard navigation.
- Visible focus states.
- Appropriate text contrast.
- Alternative text for meaningful images.
- Reduced-motion considerations for animation.

### FR-09 — SEO / Shareability

The site should provide appropriate page metadata so that the portfolio has a meaningful title, description, and social preview where supported by the implementation.

---

## 10. Non-Functional Requirements

### Performance

The portfolio should load quickly and avoid unnecessary client-side work, dependencies, or large assets.

### Maintainability

The codebase should remain understandable and modular as the portfolio grows.

### Reliability

The site should not contain broken navigation, dead links, console errors caused by the application, or obvious layout failures in supported screen sizes.

### Scalability

The content model and component structure should support additional projects, experiences, and sections without major architectural changes.

### Accessibility

Accessibility should be treated as a core implementation requirement rather than a final polish step.

### Security

No secrets, API keys, credentials, or private data should be exposed in the client-side application or repository.

---

## 11. Content Rules

The following rules apply to all portfolio content:

1. Do not fabricate projects, achievements, responsibilities, metrics, or technical capabilities.
2. Do not describe a learning project as production-ready without evidence.
3. Clearly label prototypes and experiments.
4. Prefer specific statements over generic marketing language.
5. Describe technologies in relation to actual work performed.
6. Keep claims proportional to the evidence available.
7. Update outdated information rather than allowing the site to become misleading.
8. Avoid unnecessary buzzwords.

The actual portfolio content is maintained in `CONTENT.md`.

---

## 12. Initial Release Scope (V1)

The release establishes a focused, uncluttered engineering portfolio containing:

- Merged Hero / introduction (with clean portrait photo).
- Selected projects (2 horizontal previews on `/`) plus dedicated `/projects` page.
- Experience (with on-demand Community & Leadership reveal) & Achievements.
- Skills / capabilities (static defensible grid, no Working Strengths).
- Education (Masters & Bachelors default with schooling toggle; no scores/focus/learnings).
- Contact (clipboard copy for Email, GitHub `dp9318`, LinkedIn URL, Discord `dp_9318`).
- Responsive behavior with zero horizontal overflow (`overflow-x: clip`, margin motifs hidden below `1280px`).
- Basic accessibility and reduced-motion support.
- Basic SEO metadata.
- Working external links in Hero / Navigation / Project modals.
- Deployment-ready production build.

V1 should prioritize **content quality, clarity, responsiveness, and credibility** over advanced functionality.

---

## 13. Future Expansion

The architecture should leave room for future capabilities without requiring them in V1.

Potential future directions include:

- Dedicated project detail pages.
- Technical project case studies.
- Interactive demonstrations.
- Engineering notes / blog-like content.
- Dynamic content management.
- Analytics.
- More advanced backend integration.
- Additional visualizations.
- Portfolio version history or changelog.
- Deeper representation of the engineering learning journey.

These are possibilities, not V1 requirements.

---

## 14. Success Criteria

The portfolio succeeds when a new visitor can answer the following questions quickly:

1. **Who is Dipankar?**
2. **What kind of engineer/developer is he becoming?**
3. **What has he actually built?**
4. **What problems has he worked on?**
5. **What technologies can he currently work with?**
6. **Where can I verify or explore his work?**
7. **How can I contact or copy his details?**

A successful portfolio should leave the visitor with a clear impression of a **curious, practical, honest, technically capable, and continuously developing engineer**.

---

## 15. Acceptance Criteria for V1

V1 is considered complete when:

- All required sections are implemented.
- The content is factually accurate.
- Projects accurately represent their current status.
- All primary navigation works.
- All intended external links work.
- The site is usable on desktop and mobile.
- Keyboard navigation and visible focus states work for interactive elements.
- Meaningful images have appropriate alternative text.
- No critical responsive layout issues remain.
- No known application-caused console errors remain.
- Production build completes successfully.
- The deployed version matches the approved design and content.
- The implementation follows the architecture, stack, and development rules defined in the other project documents.

---

## 16. Source of Truth

This PRD defines **what the portfolio is supposed to achieve and what it must contain**.

The other project documents have separate responsibilities:

- `DESIGN.md` → visual language, interaction, and user experience.
- `TECH_STACK.md` → technologies and implementation constraints.
- `CONTENT.md` → factual portfolio content.
- `ARCHITECTURE.md` → application/code structure.
- `DEVELOPMENT_RULES.md` → coding and agent behavior rules.

When implementation questions arise, these documents should be consulted together rather than treating the PRD as a replacement for the other specifications.