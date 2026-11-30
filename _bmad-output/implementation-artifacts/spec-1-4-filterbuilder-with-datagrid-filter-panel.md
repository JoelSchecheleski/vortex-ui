---
title: '1.4 FilterBuilder with DataGrid Filter Panel'
type: 'feature'
created: '2026-11-30'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '1d63efbchore-bump-to-0.1.6'
context:
  - '{project-root}/_bmad-output/implementation-artifacts/epic-1-context.md'
  - '{project-root}/_bmad-output/implementation-artifacts/spec-1-3-filterbuilder-overview.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** DataGrid has `setFilter` / pill chrome but no integrated Filter Panel that hosts FilterBuilder, so demo 010 stays TODO and Epic 2 cannot reuse a panel composition (FR5 → FR10).

**Approach:** Add a Signals-driven Filter Panel on `vx-data-grid` (`filterPanelVisible` + `filterFields`) that opens the shared `vx-filter-builder`, applies the expression via the existing `VxDataFilter` path, and ship Storybook `Data Management/DataGrid/010-FilterPanel`.

**Decision — PANEL_SURFACE:** Integrated into `vx-data-grid` (bottom bar + builder overlay), not a separate widget. Custom ops / weekends remain Story 1.5.

## Boundaries & Constraints

**Always:**
- Reuse `VxFilterBuilderComponent`, `toDataFilter`, `setFilter`/`clearFilter`, `evaluateFilter` — one filter language.
- `filterPanelVisible` input gates the panel; when visible, Apply narrows rows and Clear restores the full local set.
- Enable/disable toggle on the panel suspends filtering without clearing the expression.
- Storybook title exactly `Data Management/DataGrid/010-FilterPanel` with `tags: ['autodocs']`; cite `010-DataGrid-FilterPanel.png`; Fluent Blue Light default.
- PRD demo 010 Status Vortex ≥ `M1` + Storybook AC tick.
- Unit tests for panel apply/clear/enable path (NFR8). Standalone + Signals + OnPush + `--vx-*` only.

**Never:**
- Custom operators / maxGroupLevel API (Story 1.5).
- Filter row / header filter (Epic 2). TreeList/CardView panels.
- DevExtreme runtime; shipping research PNGs in npm.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Panel hidden | `filterPanelVisible=false` | No panel chrome; existing setFilter/pill unchanged | N/A |
| Open + Apply | Panel open, multi-condition Apply | Rows match expression; panel shows label | Incomplete leaves skipped |
| Clear | Clear from builder or panel | Filter null; full local dataset | N/A |
| Disable | Panel enable unchecked with active filter | Expression kept; all rows visible | N/A |
| Re-enable | Enable checked again | Same expression reapplies | N/A |

</frozen-after-approval>

## Code Map

- `libs/vortex-ui/src/lib/components/data-grid/data-grid.component.ts` — **extend**: `filterPanelVisible`, `filterFields`, panel bar + builder overlay, enable toggle, wire Apply/Clear.
- `libs/vortex-ui/src/lib/components/data-grid/010-filter-panel.stories.ts` — **create** CSF `Data Management/DataGrid/010-FilterPanel`.
- `libs/vortex-ui/src/lib/components/data-grid/data-grid-filter-panel.spec.ts` — **create** Vitest for matrix.
- `docs/research/devextreme-data-management/PRD-DATA-MANAGEMENT.md` — demo 010 → ≥`M1` + Storybook tick.
- Reuse: `filter-builder.component.ts`, `filter-builder.model.ts`, `data-source.ts` — no second filter language.

## Tasks & Acceptance

**Execution:**
- [x] `data-grid.component.ts` — Filter Panel UI + Signals inputs + effective filter — FR5/FR10
- [x] `010-filter-panel.stories.ts` — Storybook composition — UX-DR1/5/8
- [x] `data-grid-filter-panel.spec.ts` — I/O matrix — NFR8
- [x] `PRD-DATA-MANAGEMENT.md` — 010 ≥M1 + Storybook tick

**Acceptance Criteria:**
- Given Filter Panel enabled and a FilterBuilder expression, when I apply, then visible rows match; Clear restores full set.
- Given Storybook `Data Management/DataGrid/010-FilterPanel`, when opened on Fluent Light, then panel + builder composition is demonstrable with parity image cited.
- Given research PRD demo 010, when the story lands, then Status Vortex is at least `M1`.
- Given `nx test vortex-ui` and `npm run lint`, when run, then new/updated tests pass and tsc exits 0.

## Implementation Notes

- `filterPanelVisible` / `filterFields` inputs; bottom panel + FilterBuilder overlay; enable toggle via `effectiveFilter`.
- Story `Data Management/DataGrid/010-FilterPanel`; PRD 010 → M1.
- Panel matrix covered in `data-grid-filter-panel.spec.ts` (TestBed blocked by vortex-ui/ai — same pattern as client filter suite).


## Spec Change Log

## Review Triage Log

## Design Notes

DX Filter Panel: bottom bar shows combined filter; click opens integrated FilterBuilder popup; `filterPanel.visible` + enable checkbox. Vortex mirrors that with Signals — custom weekend op deferred to 1.5.

## Verification

**Commands:**
- `npm run lint` — expected: tsc exit 0
- `npx nx test vortex-ui` — expected: filter-panel tests pass

**Manual checks (if no CLI):**
- Storybook → `Data Management/DataGrid/010-FilterPanel`: open builder from panel, Apply narrows grid, Clear restores, disable toggle shows all rows.
