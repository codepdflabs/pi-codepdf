# CodePDF Package for Pi Coding Agent (`pi-codepdf`)

Official **Pi Package** (`keywords: ["pi-package"]`) bundling a native TypeScript extension (`extensions/codepdf.ts`), skill (`skills/codepdf/SKILL.md`), and prompt template (`prompts/codepdf.md`) for [pi.dev](https://pi.dev).

Because Pi executes TypeScript extensions natively via `jiti` and doesn't ship MCP in core, `extensions/codepdf.ts` registers `codepdf_generate`, `codepdf_templates`, and `codepdf_share` directly over HTTPS against `https://codepdf.dev/api/mcp`.

## Install (For Users)

```bash
# Install from npm (auto-indexed on pi.dev once published)
pi install npm:pi-codepdf

# Or test directly from local directory / Git without publishing
pi -e ./integrations/packages/pi-codepdf/extensions/codepdf.ts
pi install ./integrations/packages/pi-codepdf
```

## Publish to `pi.dev` Package Catalog (Instant)

```bash
cd integrations/packages/pi-codepdf
npm publish --access public
```

Any public npm package containing `"keywords": ["pi-package"]` and a valid `"pi"` manifest in `package.json` is automatically discovered and listed by the `pi.dev` catalog and `pi-market` CLI.
