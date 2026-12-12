---
description: Create or edit a project-aligned multi-page PDF template, JSON Schema, and runnable code across 23 libraries via CodePDF.
---

Use the `codepdf_create` (or `codepdf_edit` for existing templates/code) tool in **one call** for this request:

$ARGUMENTS

Guidelines:
- Inspect the current project codebase first (TS vs. JS, ESM vs. CommonJS, manifests, existing PDF helpers/libraries, domain models/types, and test directory) and pass `techStack` + `projectContext` so generated PDF code is based on the current project.
- Set `layoutMode: "flow"`, populate rich structured blocks (`companyName`, `title`, `subtitle`, `accentColor`, `pills`, `qrValue`, `kpis`, `fields`, `table`/`tables`, `sections`; escape literal braces as `\{{var}}`), and structure code with `codeStructure: "file"` (one file kept in the same folder as `.pdftemplate`, default) or `"folder"` (dedicated template folder).
- If writing tests for PDF generation, ALWAYS put them in the separate folder `projectLayout.testsFolder` (e.g. `tests/pdf/`), never inside the template folder.
- Do NOT upload automatically. Present the exact `installCommand`, saved paths, and runnable `code`, then ask:
  1. "Do you want to see a preview of the generated PDF?" (call `codepdf_share` with `mode: "preview"` **only if yes**, and share `previewUrl` and `password` separately)
  2. "Would you like to share this template with others?" (call `codepdf_share` with `mode: "share"` if yes)
