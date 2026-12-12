---
name: codepdf
description: >-
  Create, edit, preview, and share production PDF templates (Charts, SVG
  Vectors, Multi-Column, Footnotes, tables, and empty AcroForm fields), Draft
  2020-12 JSON Schemas, and project-aligned runnable PDF code across 23 PDF
  libraries in 8 languages — JS/TS/Node (@react-pdf/renderer, pdf-lib, jsPDF,
  pdfmake, PDFKit, Puppeteer, Playwright, HTML/CSS), Python (ReportLab,
  WeasyPrint, fpdf2, xhtml2pdf), PHP (Dompdf, TCPDF, FPDF), Rust (printpdf,
  lopdf, pdf-writer), Go (gpdf, gofpdf), C#/.NET (QuestPDF), Java (Apache
  PDFBox), and Ruby (Prawn) — using the pi-codepdf extension tools. Never
  pre-fills AcroForm fields.
---

# CodePDF Skill (Pi Coding Agent)

1. **Inspect current project first:** Check manifests, `tsconfig.json`/module format (TS vs. JS, ESM vs. CommonJS), framework and **execution environment** (`browser`/`'use client'` vs `node-server`/Next.js Route Handler vs `serverless-edge`/Workers/Lambda), existing PDF files/libraries, domain models/types, and test directory/framework, then pass `techStack` (including `framework` & `environment`) + `projectContext` into `codepdf_create` / `codepdf_edit` so CodePDF selects a compatible library across all 8 languages and 23 PDF engines (e.g. `pdf-lib` for Next.js client-side/Edge, `@react-pdf/renderer` for Next.js Route Handlers with `serverExternalPackages`) and surfaces library caveats.
2. **Discover Existing Templates (`codepdf_discover`):** Before designing a layout from scratch, call `codepdf_discover` with a `query` (and optional `category` / `limit`) to search CodePDF's 100 built-in production templates. If a strong match exists, pass its `templateSlug` into `codepdf_create` and customize branding, dynamic `{{var}}` bindings, tables, or sections on top of it.
3. **1-Call Create (`codepdf_create`):** Consider all components (`chart`, `svgVector`, `multiColumn`, `footnote`/`footnotes`, `formFields`, `watermarkText`, `batesPrefix`, `kpis`, `pills`, `qrValue`, `fields`, `table`/`tables`, `sections`; escape literal braces as `\{{var}}`). Separate static content from dynamic `{{var}}` fields/chart series/tables, and **NEVER pre-fill or bind AcroForm fields** (`FormTextField`, `Checkbox`, `RadioButton`, `Dropdown`, `Signature` always stay empty). Structure template code via `codeStructure: "file"` (default — one self-contained code file kept in the **same folder as `.pdftemplate`**) or `codeStructure: "folder"` (one dedicated per-template folder `<folder>/<slug>/`).
4. **Separate PDF test folder:** If tests are written for PDF generation, ALWAYS put them in the **separate folder** `projectLayout.testsFolder` (e.g. `tests/pdf/`, never inside the template/`.pdftemplate` folder).
5. **Edit or Bootstrap (`codepdf_edit`):** Check for an existing `*.pdftemplate` first (**Path A**) or pass `sourceMode: "from_existing_code"` + `sourceCodePath` (**Path B**).
6. **Opt-In Preview & Share (`codepdf_share`):** Never upload automatically. Present `installCommand`, JSON Schema, and saved paths, then ask whether the user wants a live preview (`mode: "preview"`) or team share link (`mode: "share"`), calling `codepdf_share` only if they say yes.
