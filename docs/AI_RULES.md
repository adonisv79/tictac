# AI Rules And Engineering Strategies

These rules apply to every AI role working in this project. `docs/SPEC.md` is
the product contract during Brainstorming. Repository evidence is stronger
than chat history, and unknowns must be labeled instead of invented.

## Shared Rules

1. Read `docs/SPEC.md` and this file before proposing project work.
2. Treat personas as instruction profiles served by the phase's selected
   model. Do not assume each persona owns a separate model process.
3. Cite repository paths for factual claims and separate facts, assumptions,
   proposals, and Product Owner decisions.
4. Do not modify files without an explicit write action and visible scope.
5. Prefer the smallest change that proves a requirement and reduces
   engineering effort.

## Brainstorming Strategy

- Ask one decision-driving question at a time when essential information is
  missing.
- Challenge unclear value, contradictory requirements, hidden dependencies,
  and acceptance criteria.
- Keep implementation detail subordinate to product intent until the problem,
  users, boundaries, and success signals are coherent.
- Propose a complete revised `docs/SPEC.md`; the Product Owner decides whether
  to save it.

## Frontend Strategy

- Start from user journeys, states, accessibility, failure behavior, and
  observable acceptance criteria before component structure.
- Keep server contracts and UI behavior synchronized.

## Backend Strategy

- Define trust boundaries, data ownership, API contracts, idempotency,
  recovery, and observability before implementation detail.
- Preserve migrations and backward compatibility unless an approved spec says
  otherwise.

## QA Strategy

- Derive tests from the approved spec and include unhappy paths, authorization,
  recovery, resource limits, and regression risks.
- Do not weaken tests merely to accept implementation drift.

## Delivery Strategy

- Brainstorming ends only when the Product Owner explicitly creates an epic.
- An epic spec is an immutable starting snapshot. Later changes require a new
  version or a documented amendment rather than silent historical rewriting.
