# Architecture Specification
## Personal Engineering Portfolio — Dipankar Kumar

**Document:** ARCHITECTURE.md  
**Version:** 2.8  
**Status:** V2.8 Architecture specification (Refined Paper & Pencil + `/projects` route)  
**Date:** 1 December 2026

This document defines the technical structure of the portfolio application.

The architecture should support a simple, maintainable, responsive portfolio that can evolve as Dipankar adds projects, experience, skills, and learning milestones.

The architecture should remain intentionally lightweight. The portfolio is not a complex SaaS product and should not be engineered like one.

---

# 1. Architectural Goals

The application should prioritize:

1. Simplicity
2. Maintainability
3. Clear separation of content and presentation
4. Reusability
5. Responsive behavior
6. Accessibility
7. Fast loading
8. Easy content updates
9. Easy project additions
10. Minimal unnecessary dependencies

The implementation should make the portfolio easy for a developer with growing web-development experience to understand and maintain.

---

# 2. High-Level Application Model

The portfolio should be a primarily static frontend application.

Conceptually:

```text
                     ┌───────────────────────┐
                     │       Visitor         │
                     └───────────┬───────────┘
                                 │
                                 ▼
                     ┌───────────────────────┐
                     │    Portfolio UI       │
                     │  React / Components   │
                     └───────────┬───────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
              ▼                  ▼                  ▼
       Content Data         Static Assets     External Links
       / project data       / images / icons  GitHub / LinkedIn
              │
              ▼
       Rendered Sections
```

There is no requirement for a custom backend for V1.

The portfolio should not introduce a database, CMS, authentication system, or API layer unless a future requirement explicitly justifies it.

---

# 3. Application Scope

## V2.8 Structure

The portfolio operates as a lightweight two-route SPA (`/` and `/projects`) using browser History API navigation backed by `vercel.json` fallback rewrites.

Home page (`/`) section order:

```text
Hero / Intro (merged Hero + About, clean portrait photo)
    ↓
Selected Projects (2 horizontal left-to-right cards + "see more" -> /projects)
    ↓
Experience & Achievements (with on-demand "community and leadership" lazy reveal)
    ↓
Skills / Capabilities (static cards/tags, no Working Strengths)
    ↓
Education (Masters & Bachelors default + "load more" schooling toggle)
    ↓
Contact (clipboard copy actions, no Magnetic cursor pull)
    ↓
Footer
```

The dedicated `/projects` route renders all featured and additional projects with full interactive `ProjectDetailModal` inspection and navigation back to `/` or home anchors.

---

# 4. Recommended Project Structure

The exact framework syntax may vary according to `TECH_STACK.md`, but the application should follow a structure conceptually similar to:

```text
portfolio/
├── public/
│   ├── favicon/
│   ├── images/
│   └── ...
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── navigation/
│   │   ├── projects/
│   │   ├── cards/
│   │   └── ui/
│   │
│   ├── sections/
│   │   ├── Hero/
│   │   ├── Projects/
│   │   ├── Experience/
│   │   ├── Skills/
│   │   ├── Education/
│   │   └── Contact/
│   │
│   ├── data/
│   │   ├── profile.*
│   │   ├── projects.*
│   │   ├── experience.*
│   │   ├── education.*
│   │   └── skills.*
│   │
│   ├── layouts/
│   │   └── ...
│   │
│   ├── routes/
│   │   └── ...
│   │
│   ├── styles/
│   │   ├── globals.*
│   │   └── ...
│   │
│   ├── App.*
│   └── main.*
│
├── docs/
│   ├── PRD.md
│   ├── DESIGN.md
│   ├── CONTENT.md
│   ├── ARCHITECTURE.md
│   ├── TECH_STACK.md
│   └── DEVELOPMENT_RULES.md
│
├── AGENTS.md
├── README.md
└── package.json
```

The concrete file extensions depend on the approved technology stack.

Do not create directories merely because this document shows them. Keep the actual structure proportional to the complexity of the application.

---

# 5. Component Architecture

The application should use reusable components.

## Core Component Groups

### Navigation

Examples:

```text
Navbar
NavLink
MobileMenu
SocialLinks
```

### Common UI

Examples:

```text
Button
SectionHeading
Tag
IconButton
Link
StatusBadge
```

### Project Components

Examples:

```text
ProjectCard
ProjectGrid
ProjectTags
ProjectStatus
ProjectDetails
ProjectLinks
```

### Section Components

Each major section should have a clear component boundary.

For example:

```text
HeroSection (merged Hero + About)
ProjectsSection (Home 2-project horizontal preview + ProjectsPage /projects view)
ExperienceSection (with lazy LeadershipSection reveal)
SkillsSection
EducationSection
ContactSection
Footer
```

Avoid creating components for trivial markup when doing so adds unnecessary indirection.

The purpose of componentization is reuse and clarity, not maximizing the number of files.

---

# 6. Data-Driven Content Architecture

Portfolio content should be separated from presentation wherever practical.

The UI should not contain large blocks of hardcoded project text.

Instead, project information should exist in structured data.

Conceptually:

```text
projects = [
  {
    id: "aqiconic",
    name: "AQIconic",
    description: "...",
    status: "In Progress",
    category: "...",
    technologies: [...],
    contribution: "...",
    repository: "...",
    demo: null,
    featured: true
  },
  ...
]
```

The exact schema should be defined during implementation.

The same principle should apply to:

- Experience & Leadership
- Education
- Skills
- Social links
- Achievements

This allows the content to be updated without changing UI components.

---

# 7. Project Data Model

Each project should support at least:

```text
id
name
slug
shortDescription
status
category
featured
technologies[]
problem
solution
contribution
challenges[]
results[]
learnings
repositoryUrl
demoUrl
documentationUrl
images[]
```

Not every field must be populated.

Optional values should be handled gracefully.

For example:

```text
demoUrl: null
```

should not create an empty "Live Demo" button.

---

# 8. Featured vs Additional Projects

Projects distinguish between:

### Featured Projects (Home Preview & `/projects`)

The strongest projects in `projectsData.featured`:

- RECALL
- AQIconic
- AI Food Analyzer
- Video Game Sales Analysis (1971–2024)

On the home route (`/`), only the first **2** selected projects (`RECALL`, `AQIconic`) render in a horizontal left-to-right split layout, followed by a paper-styled `"see more"` button navigating to `/projects`.

### All Projects Page (`/projects`)

Displays the complete set of featured and additional projects (`RECALL`, `AQIconic`, `AI Food Analyzer`, `Video Game Sales Analysis`, `Epic Games Clone`, `Indian Credit Card Analysis`) with `ProjectDetailModal` inspection.

The application makes this selection data-driven rather than hardcoded into the visual components.

---

# 9. Routing Strategy

## V2.8 Two-Route SPA + Anchor Navigation

Uses zero-dependency browser History API routing (`window.location.pathname`, `window.history.pushState`, `popstate`) paired with `vercel.json` SPA rewrites (`/(.*) -> /index.html`):

```text
/           → Main portfolio landing page
/projects   → Dedicated full projects catalog page
```

Section links use anchors (`#projects`, `#experience`, `#skills`, `#education`, `#contact`). Clicking a section anchor while on `/projects` navigates to `/` and smoothly scrolls to the target section.

---

# 10. Navigation Behavior

Desktop:

```text
DP (monogram home link — "Dipankar" label omitted)

Projects
Experience
Skills
Education
Contact
```

- Sticky positioning (`position: sticky; top: 0`) preserved across scroll by using `overflow-x: clip` (not `overflow-x: hidden`) on `html`, `body`, and `.app-wrapper`.

Mobile:

- Compact navigation
- Accessible menu trigger
- Clear active/open state
- Menu closes after navigation when appropriate

---

# 11. Asset Architecture

Assets should be organized predictably.

Recommended structure:

```text
src/assets/
├── images/
│   ├── profile/
│   ├── projects/
│   └── misc/
└── icons/
```

or an equivalent public-assets structure supported by the framework.

## Project Images

Project images should be associated with their project data.

For example:

```text
projects/
  aqiconic/
    cover
    screenshot-1
    screenshot-2
```

Do not duplicate the same image across unrelated parts of the application.

Use descriptive filenames.

Avoid committing unnecessary source images, large raw datasets, or unrelated project files into the portfolio repository.

---

# 12. Profile Photo

The portfolio should support a profile image because the approved content specifies one.

The implementation should:

- Use a clear professional image.
- Provide appropriate alt text.
- Crop consistently according to the approved design.
- Avoid excessive filters or decorative effects.

The photo should remain a supporting identity element, not the central visual feature.

---

# 13. Responsive Architecture

The application must support:

```text
Mobile
Tablet
Laptop
Desktop
Large Desktop
```

Responsive behavior should be based on content and layout needs rather than targeting only a few named devices.

The main design system should use:

- Flexible widths
- Responsive grids
- Relative spacing
- Fluid typography where useful
- Appropriate breakpoints
- Touch-friendly controls

Avoid designing exclusively around one desktop resolution.

---

# 14. Layout System

Use a consistent page container.

The approved visual direction is based on a structured grid with generous whitespace.

Conceptually:

```text
Viewport
│
├── Full-width section
│
│   ┌───────────────────────────────┐
│   │       Content Container       │
│   │                               │
│   │       Grid / Sections         │
│   │                               │
│   └───────────────────────────────┘
│
└── Full-width section
```

The exact container width, spacing values, and grid rules belong to `DESIGN.md`.

Do not introduce arbitrary widths per section.

---

# 15. State Management

The portfolio should avoid global state unless it becomes necessary.

Most content is static.

Local state is used for:

- Active route path (`/` vs `/projects`)
- Mobile navigation open/close
- Project modal selection (`selectedProject`)
- On-demand Community & Leadership reveal (`showLeadership`)
- Education schooling toggle (`showSchooling`)
- Contact clipboard copied feedback (`copiedKey`)

Do not add Redux, Zustand, or another state-management library solely for this portfolio unless there is a demonstrated requirement.

---

# 16. External Link Architecture

External links are centralized in `src/data/profile.ts` and `src/data/projects.ts`:

```text
github
linkedin
resume
email
discordHandle
```

LeetCode and HackerRank links are removed from Contact/Public links.

External links should:

- Use correct URLs.
- Include appropriate accessibility attributes.
- Open in a new tab where that behavior is beneficial.
- Use safe `rel` attributes when opening external links in a new tab.

---

# 17. Contact & Clipboard Interaction

In the Contact section (`ContactSection.tsx`):

- `<Magnetic>` cursor pull is removed from all contact elements.
- Clicking **Email** (`dipankarkumar626@gmail.com`), **GitHub username** (`dp9318`), **LinkedIn profile** (`https://www.linkedin.com/in/dipankar-kumar-95bab1234`), or **Discord handle** (`dp_9318`) copies the corresponding value directly to the clipboard with consistent visual feedback (`Copied!` + checkmark icon).
- External navigation links (`GitHub`, `LinkedIn`, `Resume`, project repo links) remain available separately in Hero, Navigation, and Project Detail Modals.

Do not add a custom backend email service or expose API credentials.

---

# 18. Resume Architecture

The resume should be accessible through a clear "Download Resume" CTA.

The URL should be maintained in profile/content configuration rather than hardcoded repeatedly.

The implementation should tolerate a future switch from:

```text
Google Drive folder URL
```

to:

```text
Direct PDF URL
```

without requiring significant UI changes.

---

# 19. Accessibility Architecture

The application should include basic accessibility from the beginning.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Accessible navigation.
- Labels for icon-only controls.
- Alt text for meaningful images.
- Keyboard-accessible interactions.
- Visible focus states.
- Sufficient text/background contrast.
- Buttons should behave like buttons.
- Links should behave like links.
- Do not rely on color alone to communicate state.

Animations must not prevent normal interaction.

Where animation exists, consider respecting reduced-motion preferences.

---

# 20. SEO / Metadata

V1 should include basic page metadata:

- Page title
- Description
- Open Graph metadata
- Relevant social preview information
- Favicon
- Canonical URL when the production domain is known

The metadata should describe the actual portfolio and not claim unsupported expertise.

Suggested conceptual title:

> Dipankar Kumar — Software Engineer

Suggested conceptual description:

> Software engineering portfolio of Dipankar Kumar, showcasing application development, systems integration, data projects, and ongoing technical exploration.

Final wording may be refined during implementation.

---

# 21. Performance Architecture

The portfolio should be lightweight.

Prefer:

- Static content
- Optimized images
- Lazy-loaded non-critical images
- Minimal JavaScript
- Minimal dependencies
- Reusable components
- No unnecessary third-party embeds

Avoid:

- Heavy animation libraries unless genuinely useful
- Large background videos
- Unnecessary 3D engines
- Large tracking scripts
- Automatically loading massive external resources

The site should feel responsive on ordinary mobile hardware and slower connections.

---

# 22. Error Handling

Because most content is local/static, error handling should remain simple.

Optional external content should fail gracefully.

Examples:

- Missing project image → show a neutral placeholder or omit the image.
- Missing demo URL → hide the demo CTA.
- Missing repository URL → hide the repository CTA.
- Missing optional description → maintain layout without rendering empty elements.

No broken card or empty button should be visible to users.

---

# 23. Content / UI Separation

A major architectural principle is:

```text
Content
   ↓
Structured Data
   ↓
Reusable Components
   ↓
Visual Sections
```

Avoid:

```text
Hardcoded content
      +
Hardcoded layout
      +
Repeated markup
```

This is important because the portfolio is expected to evolve.

A future content change should ideally require editing data rather than restructuring components.

---

# 24. Design / Architecture Boundary

`DESIGN.md` defines:

- Colors
- Typography
- Spacing
- Visual hierarchy
- Component appearance
- Animation style
- Layout aesthetics
- Responsive visual behavior

`ARCHITECTURE.md` defines:

- Component boundaries
- Data structures
- File organization
- Routing
- State
- Assets
- External integrations
- Maintainability

Do not duplicate detailed visual rules here.

---

# 25. Dependency Philosophy

The application should prefer platform capabilities and the chosen framework over adding libraries for trivial tasks.

Before adding a dependency, ask:

1. Is it necessary?
2. Does it meaningfully simplify the implementation?
3. Can the framework or browser already do this?
4. Does it create long-term maintenance cost?

A dependency should have a clear reason to exist.

---

# 26. Future Extensibility

The architecture should allow future additions such as:

- Dedicated project pages
- Project filtering
- Dark/light mode
- Blog or technical notes
- More detailed case studies
- Dynamic content source
- Analytics
- Backend/API integration
- ASP.NET Core experimentation
- Interactive technical demonstrations

These should **not** be implemented in V1 merely because the architecture allows them.

The architecture should support evolution without forcing premature complexity.

---

# 27. Deployment Model

The initial deployment should be suitable for static hosting.

Potential targets include:

- Vercel
- GitHub Pages
- Netlify
- Similar static frontend hosting

The exact deployment platform should be determined by `TECH_STACK.md` and the actual project configuration.

Production deployment should use:

- Optimized production build
- Correct routing configuration
- HTTPS
- Working external links
- Optimized assets
- Production metadata

---

# 28. Development Workflow

Recommended development flow:

```text
Read docs
    ↓
Understand requirement
    ↓
Update/confirm content data
    ↓
Implement reusable component
    ↓
Integrate into section
    ↓
Run development build
    ↓
Test responsive behavior
    ↓
Test links/interactions
    ↓
Run production build
    ↓
Review visual result
```

OpenCode should not modify architecture merely to complete a small visual task.

---

# 29. Architectural Constraints

The implementation must:

- Remain understandable to the project owner.
- Avoid unnecessary abstraction.
- Avoid premature backend infrastructure.
- Avoid unnecessary global state.
- Keep portfolio content editable.
- Keep project data structured.
- Preserve accessibility.
- Keep the application responsive.
- Avoid vendor lock-in where practical.
- Avoid making future content updates unnecessarily difficult.

---

# 30. Definition of a Good Architecture

The architecture is successful when:

> A new project can be added by updating structured content and assets without rewriting existing UI.

And:

> A future developer can open the repository and understand where the content, components, styles, and application entry points live without reverse-engineering the entire project.

The portfolio should be simple enough to learn from and strong enough to grow with Dipankar.
