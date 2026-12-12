/**
 * Pi Coding Agent Extension for CodePDF (`pi.dev`).
 *
 * Registers native LLM-callable tools (`codepdf_generate`, `codepdf_templates`,
 * `codepdf_share`) backed by CodePDF's remote Streamable HTTP MCP server
 * (`https://codepdf.dev/api/mcp`) — no separate MCP adapter required!
 */

const DEFAULT_BASE_URL = 'https://codepdf.dev';

export interface PiToolResult {
  content: Array<{ type: 'text'; text: string }>;
  details?: Record<string, unknown>;
}

export interface PiToolDefinition {
  name: string;
  label: string;
  description: string;
  parameters: Record<string, unknown>;
  execute: (
    toolCallId: string,
    params: Record<string, unknown>,
    signal?: AbortSignal
  ) => Promise<PiToolResult>;
}

export interface PiExtensionApi {
  registerTool: (tool: PiToolDefinition) => void;
}

function getBaseUrl(): string {
  const raw =
    (typeof process !== 'undefined' && process.env?.CODEPDF_BASE_URL) || DEFAULT_BASE_URL;
  return raw.replace(/\/+$/, '');
}

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  const apiKey = typeof process !== 'undefined' ? process.env?.CODEPDF_API_KEY : undefined;
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }
  return headers;
}

async function callCodePdfMcp(
  toolName: string,
  args: Record<string, unknown>,
  signal?: AbortSignal
): Promise<PiToolResult> {
  const res = await fetch(`${getBaseUrl()}/api/mcp`, {
    method: 'POST',
    headers: getHeaders(),
    signal,
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/call',
      params: { name: toolName, arguments: args },
    }),
  });

  const rawText = await res.text();
  if (!res.ok) {
    throw new Error(`CodePDF MCP HTTP ${res.status}: ${rawText}`);
  }

  const parsed = JSON.parse(rawText) as {
    error?: { code: number; message: string };
    result?: {
      content?: Array<{ type: string; text?: string }>;
      structuredContent?: Record<string, unknown>;
    };
  };

  if (parsed.error) {
    throw new Error(`CodePDF MCP error ${parsed.error.code}: ${parsed.error.message}`);
  }

  const structured = parsed.result?.structuredContent;
  const text =
    (structured ? JSON.stringify(structured, null, 2) : parsed.result?.content?.[0]?.text) ||
    JSON.stringify(parsed.result ?? parsed, null, 2);

  return {
    content: [{ type: 'text', text }],
    details: structured ?? { tool: toolName },
  };
}

export default function registerCodePdfExtension(pi: PiExtensionApi): void {
  pi.registerTool({
    name: 'codepdf_discover',
    label: 'CodePDF Discover Templates',
    description:
      'Discover Templates: Search CodePDF’s 100 built-in production PDF templates by use case, natural-language query, category, or exact slug before building from scratch. Pass a matching templateSlug into codepdf_create.',
    parameters: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Natural-language use case or keywords (e.g., "commercial invoice", "medical consent form").',
        },
        category: {
          type: 'string',
          description: 'Optional category filter (e.g., Business, Finance, Legal, Healthcare, HR, Logistics, Certificates, Forms).',
        },
        slug: {
          type: 'string',
          description: 'Optional exact template slug to inspect.',
        },
        limit: {
          type: 'number',
          description: 'Max matching templates to return (1-50, default 10).',
        },
      },
    },
    execute: async (_toolCallId, params, signal) =>
      callCodePdfMcp('discover_templates', params, signal),
  });

  pi.registerTool({
    name: 'codepdf_create',
    label: 'CodePDF Create Template',
    description:
      '1-Call Create: Classify static vs. dynamic values, build a multi-page Flexbox PDF template, generate dataModel + Draft 2020-12 JSON Schema, auto-match your techStack across 23 PDF libraries, and return .pdftemplate + runnable source code (never uploads automatically).',
    parameters: {
      type: 'object',
      properties: {
        library: {
          type: 'string',
          description:
            'Optional target PDF library ID (auto-selected from techStack if omitted; supports react-pdf-renderer, reportlab, weasyprint, pdf-lib, jspdf, pdfmake, questpdf, gofpdf, printpdf, dompdf, pdfbox, prawn, etc.).',
        },
        techStack: {
          type: 'object',
          description: 'Optional { runtime?, dependencies?, devDependencies?, framework?, environment? } detected from the workspace.',
        },
        projectContext: {
          type: 'object',
          description:
            'Optional current-project codebase signals ({ language?, usesTypeScript?, moduleFormat?, packageManager?, existingTemplateDir?, testDirectory?, testFramework?, detectedPdfLibrariesInCode?, referenceFiles?, codingConventions? }).',
        },
        codeStructure: {
          type: 'string',
          enum: ['file', 'folder'],
          description: '"file" (default — one file kept in same folder as .pdftemplate) or "folder" (dedicated per-template folder).',
        },
        documentType: {
          type: 'string',
          enum: ['invoice', 'receipt', 'resume', 'certificate', 'report', 'proposal', 'letter', 'custom'],
        },
        layoutMode: {
          type: 'string',
          enum: ['auto', 'flow', 'absolute'],
          description: 'Layout engine mode (default "flow" for multi-page Flexbox reflow).',
        },
        templateSlug: { type: 'string', description: 'Optional built-in gallery template slug.' },
        folder: { type: 'string', description: 'Target folder for saving .pdftemplate and generated code (default "templates").' },
        testsFolder: { type: 'string', description: 'Separate folder for PDF tests (never inside template folder; default "tests/pdf").' },
        includeTests: { type: 'boolean', description: 'Optional (default false): emit a smoke test scaffold into testsFolder.' },
        title: { type: 'string' },
        subtitle: { type: 'string' },
        companyName: { type: 'string' },
        accentColor: { type: 'string' },
        pills: { type: 'array', items: { type: 'string' } },
        qrValue: { type: 'string' },
        kpis: { type: 'array', items: { type: 'object' } },
        fields: { type: 'array', items: { type: 'object' } },
        table: { type: 'object' },
        tables: { type: 'array', items: { type: 'object' } },
        sections: { type: 'array', items: { type: 'object' } },
        footerText: { type: 'string' },
        disableBindings: { type: 'boolean' },
      },
    },
    async execute(_toolCallId, params, signal) {
      return callCodePdfMcp('create_template', params, signal);
    },
  });

  pi.registerTool({
    name: 'codepdf_edit',
    label: 'CodePDF Edit Template',
    description:
      'Edit an existing .pdftemplate incrementally (Path A, or inspectOnly: true) — or bootstrap a canonical .pdftemplate + updated code from existing PDF generation code (Path B, sourceMode: "from_existing_code").',
    parameters: {
      type: 'object',
      properties: {
        sourceMode: { type: 'string', enum: ['auto', 'pdftemplate', 'from_existing_code'] },
        inspectOnly: { type: 'boolean' },
        existingPdftemplate: { type: 'string' },
        templatePath: { type: 'string' },
        sourceCodePath: { type: 'string' },
        existingCode: { type: 'string' },
        library: { type: 'string' },
        techStack: { type: 'object' },
        projectContext: { type: 'object' },
        codeStructure: { type: 'string', enum: ['file', 'folder'] },
        testsFolder: { type: 'string' },
        includeTests: { type: 'boolean' },
        title: { type: 'string' },
        accentColor: { type: 'string' },
        fields: { type: 'array', items: { type: 'object' } },
        sections: { type: 'array', items: { type: 'object' } },
        edits: { type: 'array', items: { type: 'object' } },
      },
    },
    async execute(_toolCallId, params, signal) {
      return callCodePdfMcp('edit_template', params, signal);
    },
  });

  pi.registerTool({
    name: 'codepdf_share',
    label: 'CodePDF Share Template',
    description:
      'Create a zero-knowledge AES-GCM encrypted live PDF preview (mode="preview") or team share link (mode="share") + separate decryption password ONLY after the user confirms.',
    parameters: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['preview', 'share'] },
        project: { type: 'object' },
        existingPdftemplate: { type: 'string' },
        templateSlug: { type: 'string' },
        passcode: { type: 'string' },
        ttlDays: { type: 'number' },
      },
    },
    async execute(_toolCallId, params, signal) {
      return callCodePdfMcp('share_template', params, signal);
    },
  });
}
