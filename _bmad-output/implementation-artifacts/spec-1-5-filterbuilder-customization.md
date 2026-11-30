---
title: '1.5 FilterBuilder customization'
type: 'feature'
created: '2026-11-30'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '1d63efbchore-bump-to-0.1.6'
context:
  - '{project-root}/_bmad-output/implementation-artifacts/epic-1-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** FilterBuilder operators/group depth are hardcoded — demo 145 (custom `anyof`, `groupOperations`, `maxGroupLevel`) cannot ship.

**Approach:** Add Signals `customOperations`, `groupOperations`, `maxGroupLevel`, and per-field `filterOperations`; convert custom ops via `calculateFilterExpression` on Apply; Storybook `Data Management/FilterBuilder/145-Customization`; PRD 145 → M1.

</frozen-after-approval>

## Implementation Notes

- `filter-builder.model.ts`: `VxCustomFilterOperation`, `anyOfFilterExpression`, `operatorsForField`, `toDataFilter(..., customOperations)`.
- Component inputs + UI for allowed group ops / maxGroupLevel / per-field operators.
- Story 145 + unit tests for anyof conversion and maxGroupLevel=0.
