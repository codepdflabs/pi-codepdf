---
name: codepdf
description: >-
  Create, edit, preview, and share production PDF templates, data models, Draft
  2020-12 JSON Schemas, and project-aligned runnable PDF generation code across
  23 PDF libraries in 8 runtimes using the pi-codepdf extension tools.
---

# CodePDF Skill (Pi Coding Agent)

1. **Inspect current project first:** Check manifests, `tsconfig.json`/module format (TS vs. JS, ESM vs. CommonJS), framework and **execution environment** (`browser`/`'use client'` vs `node-server`/Next.js Route Handler vs `serverless-edge`/Workers/Lambda), existing PDF files/libraries, domain models/types, and test directory/framework, then pass `techStack` (including `framework` & `environment`) + `projectContext` into `codepdf_create` / `codepdf_edit` so CodePDF selects a compatible library (e.g. `pdf-lib` for Next.js client-side/Edge, `@react-pdf/renderer` for Next.js Route Handlers with `serverExternalPackages`) and surfaces library caveats.
2. **1-Call Create (`codepdf_create`):** Separate static content from dynamic `{{var}}` fields/tables (`layoutMode: "flow"`, `kpis`, `pills`, `qrValue`, `fields`, `table`/`tables`, `sections`; escape literal braces as `\{{var}}`). Structure template code via `codeStructure: "file"` (default — one self-contained code file kept in the **same folder as `.pdftemplate`**) or `codeStructure: "folder"` (one dedicated per-template folder `<folder>/<slug>/`).
3. **Separate PDF test folder:** If tests are written for PDF generation, ALWAYS put them in the **separate folder** `projectLayout.testsFolder` (e.g. `tests/pdf/`, never inside the template/`.pdftemplate` folder).
4. **Edit or Bootstrap (`codepdf_edit`):** Check for an existing `*.pdftemplate` first (**Path A**) or pass `sourceMode: "from_existing_code"` + `sourceCodePath` (**Path B**).
5. **Opt-In Preview & Share (`codepdf_share`):** Never upload automatically. Present `installCommand`, JSON Schema, and saved paths, then ask whether the user wants a live preview (`mode: "preview"`) or team share link (`mode: "share"`), calling `codepdf_share` only if they say yes.
