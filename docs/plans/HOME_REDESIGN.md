# Homepage and About Me redesign

## Objective

Improve the personal portfolio homepage, introduce a
dedicated About Me page, and create a more engaging
experience through purposeful and accessible motion.

## Current implementation

- The homepage contains a hero, personal interests, and contact links.
- Personal interests are presented as expandable rows, with a link to TrackDex.
- Dedicated About Me page with contacts.
- Contact actions lead to the About me page contacts section.
- Projects and experience already have dedicated pages.
- Basic control transitions are implemented.

## Scope

- Homepage redesign.
- Bilingual About Me page.
- Personal interests and content.
- Navigation and contact destinations.
- Accessible animations and microinteractions.

## Product decisions

- Remove the featured project section from the homepage.
- Keep dedicated project and experience pages.
- Improve the homepage introduction and calls to action.
- Expand the personal interests section with expandable rows:
  - Football and training.
  - Pokémon card collecting.
  - LEGO.
  - Travel.
- Connect the Pokémon interest to the TrackDex project.
- Preserve quick contact links on the homepage.
- Add a dedicated contact section to the About Me page.
- Redirect the main contact action to that section.

## Technical decisions

- Preserve static site generation.
- Share page implementations across locales.
- Reuse existing components and design tokens.
- Prefer native CSS and targeted browser JavaScript.
- Use Impeccable for visual design.
- Use Emil's skills for motion and interactions.
- Follow the repository's coding rules and design system.
- Preserve both themes and languages.
- Avoid unnecessary dependencies.

## Implementation steps

### Phase 1 — About Me page

- [x] Inspect existing routes and navigation.
- [x] Extend localized routing and messages.
- [x] Create the shared About Me page component.
- [x] Create Italian and English routes.
- [x] Reuse existing contact links.
- [x] Update navigation and contact destinations.
- [x] Verify the new page in both languages and themes.

### Phase 2 — Homepage redesign

- [x] Review the existing homepage structure.
- [x] Validate the approved visual direction.
- [x] Refine the introduction and calls to action.
- [x] Remove the featured project section.
- [x] Expand the personal interests section.
- [x] Implement accessible expandable interest rows.
- [x] Add the TrackDex project connection.
- [x] Preserve quick contact links.
- [x] Verify responsive layouts.

### Phase 3 — Motion and interactions

- [x] Evaluate one-time typing animation in the hero.
- [x] Evaluate scroll reveal animations and remove them after testing.
- [x] Refine expandable content transitions.
- [x] Evaluate improvements to menu interactions.
- [x] Respect reduced-motion preferences.
- [x] Verify accessibility and performance.

### Phase 4 — Final review

- [x] Review visual consistency.
- [x] Review both supported languages.
- [x] Review both supported themes.
- [x] Perform guided code review.
- [x] Verify keyboard navigation and focus.
- [x] Verify relevant responsive breakpoints.
- [x] Run formatting and type checks.
- [x] Verify production build.
- [x] Update project documentation and roadmap.

## Acceptance criteria

- The homepage presents professional and personal content
  without relying on a featured project section.
- The About Me page is accessible in Italian and English.
- Language switching preserves equivalent pages.
- Contact actions lead to the intended destination.
- Existing project and experience pages remain functional.
- Layouts work across supported viewport sizes and themes.
- Animations do not block access to content.
- Reduced-motion preferences are respected.
- Formatting, type checks, and production build pass.

## Open questions

- Finalize the bilingual About Me copy within the approved layout.
- Exact animation timing and easing.
- Whether page transitions provide sufficient value.
- Whether new reusable components are necessary.

## Progress

Status: Complete.

Final review: Verified Home and About in both languages and themes. Formatting, Astro diagnostics, and the static build passed. All local links and assets resolved.

## Maintenance

Update this plan after each verified implementation step.
Record meaningful decisions and deviations.

Follow AGENTS.md and docs/PLANS.md.
The user performs all repository changes.
