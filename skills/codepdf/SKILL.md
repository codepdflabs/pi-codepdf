---
name: codepdf
description: >-
  Generate PDF templates and runnable PDF code for your project across 23 PDF
  libraries in 8 languages — JavaScript/TypeScript (@react-pdf/renderer,
  pdf-lib, jsPDF, pdfmake, PDFKit, Puppeteer, Playwright, HTML/CSS), Python
  (ReportLab, WeasyPrint, fpdf2, xhtml2pdf), PHP (Dompdf, TCPDF, FPDF), Rust
  (printpdf, lopdf, pdf-writer), Go (gpdf, gofpdf), C#/.NET (QuestPDF), Java
  (Apache PDFBox), and Ruby (Prawn) — using the pi-codepdf extension tools.
---

# Generate PDF Templates for Your Project

1. **Determine Project Language & Runtime First:** Inspect standard project manifests (`package.json`, `tsconfig.json`, `pyproject.toml`, `composer.json`, `Cargo.toml`, `go.mod`, `*.csproj`, `pom.xml`, `Gemfile`, `build.sbt`, `*.fsproj`, `mix.exs`, `Package.swift`, `pubspec.yaml` — never `.env` or secret files) and execution environment (`browser` vs `node-server` vs `serverless-edge` vs `backend`) before invoking tools. When the stack is outside the 8 native languages, pass `techStack.runtime` so CodePDF applies the Portable Template Standard (`html` + `templates/<slug>.pdftemplate` + Draft 2020-12 `jsonSchema` + sidecar bridge guidance); when no tech stack exists yet, omit `library`/`techStack` to apply the Greenfield Standalone Standard (`pdf-lib`, `layoutMode: "flow"`, `A4`/`LETTER`, `camelCase` bindings, empty AcroForms, separate `tests/pdf/`).
2. **Discover Existing Templates (`codepdf_discover`):** Call `codepdf_discover` with a `query` to search CodePDF's 100 built-in templates before building from scratch, passing a matched `templateSlug` into `codepdf_create`.
3. **Create Template (`codepdf_create`):** Pass the detected `library` and minimal `techStack`. Keep AcroForm fields (`FormTextField`, `Checkbox`, `RadioButton`, `Dropdown`, `Signature`) strictly empty. Statically review returned code before saving inside the project workspace (keep any PDF tests in a separate `tests/pdf/` folder) and never run package installs without user approval.
4. **Edit or Bootstrap (`codepdf_edit`):** Update an existing `*.pdftemplate` (**Path A**) or bootstrap from existing PDF code via `sourceMode: "from_existing_code"` (**Path B**). Before sending an existing `.pdftemplate` or extracted project layout over remote HTTP to `codepdf.dev` for stateless processing, warn the user about third-party disclosure, advise redacting proprietary or sensitive text, and obtain explicit confirmation.
5. **Opt-In Visual Preview (`codepdf_share`):** Never upload automatically. Call `codepdf_share` only after explicit user confirmation, and never request, accept, echo, or pass user passwords, API keys, or secrets.
