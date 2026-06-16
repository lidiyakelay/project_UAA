const fs = require('fs');
const path = require('path');
const { mdToPdf } = require('md-to-pdf');

const ROOT = path.join(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const PDF_DIR = path.join(ROOT, 'docs', 'pdf');

const STYLES = `
  @page { margin: 20mm 18mm 24mm 18mm; }
  body {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    font-size: 11pt;
    line-height: 1.55;
    color: #0f172a;
    max-width: 100%;
  }
  h1 {
    font-size: 22pt;
    color: #1e3a8a;
    border-bottom: 3px solid #2563eb;
    padding-bottom: 8px;
    margin-top: 0;
    page-break-after: avoid;
  }
  h2 {
    font-size: 15pt;
    color: #1e40af;
    margin-top: 24px;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 4px;
    page-break-after: avoid;
  }
  h3 {
    font-size: 12pt;
    color: #334155;
    margin-top: 18px;
    page-break-after: avoid;
  }
  h4 { font-size: 11pt; color: #475569; page-break-after: avoid; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 12px 0 16px;
    font-size: 10pt;
    page-break-inside: avoid;
  }
  th, td {
    border: 1px solid #cbd5e1;
    padding: 8px 10px;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #eff6ff;
    color: #1e3a8a;
    font-weight: 600;
  }
  tr:nth-child(even) td { background: #f8fafc; }
  code {
    background: #f1f5f9;
    padding: 1px 5px;
    border-radius: 3px;
    font-size: 9.5pt;
    font-family: 'Consolas', 'Monaco', monospace;
  }
  pre {
    background: #0f172a;
    color: #e2e8f0;
    padding: 14px 16px;
    border-radius: 8px;
    font-size: 8.5pt;
    line-height: 1.45;
    overflow-x: auto;
    page-break-inside: avoid;
    white-space: pre-wrap;
    word-wrap: break-word;
  }
  pre code {
    background: none;
    color: inherit;
    padding: 0;
  }
  blockquote {
    border-left: 4px solid #2563eb;
    margin: 12px 0;
    padding: 8px 16px;
    background: #f8fafc;
    color: #334155;
    page-break-inside: avoid;
  }
  hr {
    border: none;
    border-top: 1px solid #e2e8f0;
    margin: 24px 0;
  }
  ul, ol { margin: 8px 0 12px; padding-left: 24px; }
  li { margin-bottom: 4px; }
  a { color: #2563eb; text-decoration: none; }
  p { margin: 8px 0; }
  .cover-title {
    text-align: center;
    margin-top: 80px;
  }
`;

const DOCUMENTS = [
  {
    input: '01-project-proposal.md',
    output: 'UAA-Project-Proposal.pdf',
    title: 'Project Proposal',
  },
  {
    input: '02-software-requirements-specification.md',
    output: 'UAA-Software-Requirements-Specification.pdf',
    title: 'Software Requirements Specification',
  },
  {
    input: '03-software-design-specification.md',
    output: 'UAA-Software-Design-Specification.pdf',
    title: 'Software Design Specification',
  },
  {
    input: '04-ui-ux-design.md',
    output: 'UAA-UI-UX-Design.pdf',
    title: 'UI/UX Design Specification',
  },
];

async function generatePdf(doc) {
  const inputPath = path.join(DOCS_DIR, doc.input);
  const outputPath = path.join(PDF_DIR, doc.output);
  const markdown = fs.readFileSync(inputPath, 'utf8');

  const pdf = await mdToPdf(
    { content: markdown },
    {
      dest: outputPath,
      pdf_options: {
        format: 'A4',
        printBackground: true,
        margin: { top: '20mm', right: '18mm', bottom: '24mm', left: '18mm' },
        displayHeaderFooter: true,
        headerTemplate: '<div></div>',
        footerTemplate: `
          <div style="width:100%;font-size:8px;color:#64748b;padding:0 18mm;display:flex;justify-content:space-between;">
            <span>UAA — ${doc.title}</span>
            <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
          </div>
        `,
      },
      css: STYLES,
      launch_options: {
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      },
    }
  );

  if (!pdf) {
    throw new Error(`Failed to generate PDF for ${doc.input}`);
  }

  const stats = fs.statSync(outputPath);
  console.log(`✓ ${doc.output} (${(stats.size / 1024).toFixed(0)} KB)`);
}

async function main() {
  fs.mkdirSync(PDF_DIR, { recursive: true });

  console.log('Generating PDFs...\n');
  for (const doc of DOCUMENTS) {
    await generatePdf(doc);
  }
  console.log(`\nDone. PDFs saved to: ${PDF_DIR}`);
}

main().catch((err) => {
  console.error('PDF generation failed:', err);
  process.exit(1);
});
