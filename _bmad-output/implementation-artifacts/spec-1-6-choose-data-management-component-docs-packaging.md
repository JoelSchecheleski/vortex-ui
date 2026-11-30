---
title: '1.6 Choose Data Management Component docs & packaging'
type: 'feature'
created: '2026-11-30'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
baseline_commit: '1d63efbchore-bump-to-0.1.6'
context:
  - '{project-root}/_bmad-output/implementation-artifacts/epic-1-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Consumers lack “Choose a component” guidance (FR42) and a tree-shakeable `vortex-ui/grid` import path (FR40).

**Approach:** Add Storybook MDX `Data Management/_Docs/Choose-a-Component` (PRD §5.1 matrix) and secondary entry `vortex-ui/grid` (+ `@vortex-ui/grid` path alias).

</frozen-after-approval>

## Implementation Notes

- MDX: `libs/vortex-ui/src/lib/docs/data-management/choose-a-component.mdx`
- Secondary entry: `libs/vortex-ui/grid/` (ng-package + README) re-exporting DataGrid, FilterBuilder, DataSource
- `tsconfig.base.json` paths: `vortex-ui/grid`, `@vortex-ui/grid`
- Gallery catalog snippets updated to show `vortex-ui/grid` imports
